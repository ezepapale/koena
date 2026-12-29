-- KOENA etapa 2: equipo (entrenador, nutricionista), cuestionario inicial, programas con aprobación y seguimiento.
alter table public.socios drop constraint socios_rol_check;
alter table public.socios add constraint socios_rol_check check(rol in('socio','admin','entrenador','nutricionista'));

-- cuestionario: el equipo lo ve solo si la persona dio su permiso expreso
create table public.fichas(
  socio_id uuid primary key references public.socios(id) on delete cascade,
  datos jsonb not null default '{}' check(jsonb_typeof(datos)='object' and pg_column_size(datos)<30000),
  enviada timestamptz,
  permiso timestamptz,
  retirado timestamptz,
  version text not null default '',
  firma text not null default '' check(length(firma)<=80),
  cambio timestamptz not null default now()
);
create table public.programas(
  id bigint generated always as identity primary key,
  socio_id uuid not null references public.socios(id) on delete cascade,
  estado text not null default 'borrador' check(estado in('borrador','activo','archivado')),
  ent jsonb check(pg_column_size(ent)<200000),
  nut jsonb check(pg_column_size(nut)<60000),
  ent_ok timestamptz, ent_por uuid references auth.users(id) on delete set null,
  nut_ok timestamptz, nut_por uuid references auth.users(id) on delete set null,
  mensaje text not null default '' check(length(mensaje)<=800),
  desde date,
  creado timestamptz not null default now(),
  cambio timestamptz not null default now()
);
create unique index programas_un_borrador on public.programas(socio_id) where estado='borrador';
create unique index programas_un_activo on public.programas(socio_id) where estado='activo';
create index on public.programas(socio_id);
create index on public.programas(ent_por);
create index on public.programas(nut_por);
create table public.mensajes(
  id bigint generated always as identity primary key,
  socio_id uuid not null references public.socios(id) on delete cascade,
  equipo boolean not null,
  autor text not null,
  texto text not null check(length(trim(texto)) between 1 and 1000),
  creado timestamptz not null default now(),
  leido timestamptz
);
create index on public.mensajes(socio_id,id);

create function privado.rol() returns text language sql stable security definer set search_path='' as
$$ select s.rol from public.socios s where s.id=(select auth.uid()) and s.estado='activo' and not s.debe_cambiar $$;
create function privado.equipo() returns boolean language sql stable set search_path='' as
$$ select coalesce(privado.rol() in('admin','entrenador','nutricionista'),false) $$;
create function privado.exige_equipo(p text default 'todos') returns text language plpgsql stable set search_path='' as $$
declare r text:=privado.rol();
begin
  if r is null or not(r='admin' or (p='ent' and r='entrenador') or (p='nut' and r='nutricionista') or (p='todos' and r in('entrenador','nutricionista')))
  then raise exception 'No tenés permiso para esto' using errcode='42501'; end if; return r;
end $$;
-- permiso vigente de la persona para que el equipo vea su salud y su seguimiento
create function privado.permite(p uuid) returns boolean language sql stable security definer set search_path='' as
$$ select exists(select 1 from public.fichas f where f.socio_id=p and f.permiso is not null and f.enviada is not null) $$;

alter table public.fichas enable row level security;
alter table public.programas enable row level security;
alter table public.mensajes enable row level security;
revoke all on public.fichas, public.programas, public.mensajes from anon, authenticated;
grant select on public.fichas, public.programas, public.mensajes to authenticated;
grant all on public.fichas, public.programas, public.mensajes to service_role;
-- se lee con estas reglas y se escribe solo por las funciones de abajo
create policy fichas_ver on public.fichas for select to authenticated using(socio_id=(select auth.uid()) or (permiso is not null and enviada is not null and (select privado.equipo())));
create policy programas_ver on public.programas for select to authenticated using((socio_id=(select auth.uid()) and estado='activo') or ((select privado.equipo()) and privado.permite(socio_id)));
create policy mensajes_ver on public.mensajes for select to authenticated using(socio_id=(select auth.uid()) or (select privado.equipo()));

-- ---------- lo que usa el socio ----------
create or replace function public.mi_cuenta() returns jsonb language plpgsql security definer set search_path='' as $$
declare s public.socios; u uuid:=auth.uid(); act boolean; f public.fichas; g public.programas; b public.programas;
begin
  update public.socios set ultimo=now() where id=u and (ultimo is null or ultimo<now()-interval '10 minutes');
  select * into s from public.socios where id=u;
  if s.id is null then return null; end if;
  act:=s.estado='activo' and not s.debe_cambiar;
  select * into f from public.fichas where socio_id=u;
  select * into g from public.programas where socio_id=u and estado='activo';
  select * into b from public.programas where socio_id=u and estado='borrador';
  return jsonb_build_object('id',s.id,'nombre',s.nombre,'email',s.email,'telefono',s.telefono,'estado',s.estado,'rol',s.rol,'debe_cambiar',s.debe_cambiar,'vence',s.vence,'apto_vence',s.apto_vence,'hoy',privado.hoy(),
    'plan',(select p.nombre from public.planes p where p.id=s.plan_id),
    'pagos',(select coalesce(jsonb_agg(jsonb_build_object('fecha',x.fecha,'monto',x.monto,'hasta',x.hasta) order by x.fecha desc,x.id desc),'[]') from (select * from public.pagos where socio_id=u and anulado is null order by fecha desc,id desc limit 12) x),
    'avisos',case when act then (select coalesce(jsonb_agg(jsonb_build_object('id',a.id,'titulo',a.titulo,'texto',a.texto) order by a.id desc),'[]') from public.avisos a where a.hasta is null or a.hasta>=privado.hoy()) else '[]' end,
    'ficha',case when f.socio_id is null then null else jsonb_build_object('datos',f.datos,'enviada',f.enviada,'permiso',f.permiso,'cambio',f.cambio) end,
    'paso',jsonb_build_object('ent',b.ent_ok is not null or (b.id is null and g.id is not null),'nut',b.nut_ok is not null or (b.id is null and g.id is not null)),
    'programa',case when act and g.id is not null then jsonb_build_object('id',g.id,'ent',g.ent,'nut',g.nut,'mensaje',g.mensaje,'desde',g.desde,
       'ent_por',(select nombre from public.socios where id=g.ent_por),'nut_por',(select nombre from public.socios where id=g.nut_por)) end,
    'mensajes',(select coalesce(jsonb_agg(jsonb_build_object('id',m.id,'equipo',m.equipo,'autor',m.autor,'texto',m.texto,'creado',m.creado,'leido',m.leido) order by m.id),'[]') from (select * from public.mensajes where socio_id=u order by id desc limit 40) m));
end $$;
create function public.ficha_guardar(p_datos jsonb,p_enviar boolean,p_version text default '') returns void language plpgsql security definer set search_path='' as $$
declare u uuid:=auth.uid(); s public.socios;
begin
  select * into s from public.socios where id=u;
  if s.id is null or s.estado='suspendido' or s.debe_cambiar then raise exception 'Cuenta sin acceso'; end if;
  if p_enviar and not(coalesce((p_datos->>'ver')::boolean,false) and coalesce((p_datos->>'sal')::boolean,false) and coalesce((p_datos->>'resp')::boolean,false) and length(trim(coalesce(p_datos->>'firma','')))>3)
    then raise exception 'Falta aceptar y firmar la declaración'; end if;
  if p_enviar and (p_datos->>'nac')::date>(privado.hoy()-interval '18 years')::date then raise exception 'La app es para mayores de 18 años'; end if;
  insert into public.fichas(socio_id,datos,enviada,permiso,version,firma) values(u,p_datos,case when p_enviar then now() end,case when p_enviar then now() end,left(p_version,20),left(trim(coalesce(p_datos->>'firma','')),80))
  on conflict(socio_id) do update set datos=excluded.datos,cambio=now(),
    enviada=case when p_enviar then now() else public.fichas.enviada end, permiso=case when p_enviar then now() else public.fichas.permiso end,
    retirado=case when p_enviar then null else public.fichas.retirado end,
    version=case when p_enviar then excluded.version else public.fichas.version end, firma=case when p_enviar then excluded.firma else public.fichas.firma end;
end $$;
-- retirar el permiso: el equipo deja de ver salud y seguimiento en el momento
create function public.ficha_retirar() returns void language sql security definer set search_path='' as
$$ update public.fichas set permiso=null,retirado=now(),cambio=now() where socio_id=auth.uid() $$;
create function public.msj_enviar(p_texto text) returns void language plpgsql security definer set search_path='' as $$
declare s public.socios;
begin
  select * into s from public.socios where id=auth.uid();
  if s.id is null or s.estado='suspendido' or s.debe_cambiar then raise exception 'Cuenta sin acceso'; end if;
  if (select count(*) from public.mensajes where socio_id=s.id and not equipo and creado>now()-interval '1 hour')>=20 then raise exception 'Mandaste muchos mensajes seguidos. Esperá un rato.'; end if;
  insert into public.mensajes(socio_id,equipo,autor,texto) values(s.id,false,s.nombre,trim(p_texto));
end $$;
create function public.msj_leidos() returns void language sql security definer set search_path='' as
$$ update public.mensajes set leido=now() where socio_id=auth.uid() and equipo and leido is null $$;

-- ---------- lo que usa el equipo ----------
create function public.eq_todo() returns jsonb language plpgsql stable security definer set search_path='' as $$
declare r text:=privado.exige_equipo(); h date:=privado.hoy();
begin
  return jsonb_build_object('hoy',h,'rol',r,'yo',auth.uid(),'socios',(select coalesce(jsonb_agg(jsonb_build_object(
    'id',s.id,'nombre',s.nombre,'estado',s.estado,'telefono',s.telefono,'alta',s.alta,'ultimo',s.ultimo,'apto_vence',s.apto_vence,
    'ficha',case when f.socio_id is null then 'falta' when f.retirado is not null and f.permiso is null then 'retirada' when f.enviada is null then 'falta' else 'lista' end,
    'enviada',f.enviada,'datos',case when f.permiso is not null and f.enviada is not null then f.datos end,'firma',case when f.permiso is not null then f.firma end,
    'borrador',case when f.permiso is not null and b.id is not null then to_jsonb(b)-'socio_id' end,
    'activo',case when f.permiso is not null and g.id is not null then to_jsonb(g)-'socio_id'||jsonb_build_object('ent_n',(select nombre from public.socios where id=g.ent_por),'nut_n',(select nombre from public.socios where id=g.nut_por)) end,
    'ses',case when f.permiso is not null then (select coalesce(jsonb_agg(jsonb_build_object('d',d.data->>'date','m',(d.data->>'min')::numeric,'e',d.data->'rpe','t',d.data->>'t','k',d.data->>'k') order by d.data->>'date'),'[]') from public.docs d where d.socio_id=s.id and d.ruta like 'l/ses/%' and d.data->>'date'>=(h-60)::text) end,
    'sinleer',(select count(*) from public.mensajes m where m.socio_id=s.id and not m.equipo and m.leido is null)
   ) order by s.nombre),'[]') from public.socios s left join public.fichas f on f.socio_id=s.id left join public.programas b on b.socio_id=s.id and b.estado='borrador' left join public.programas g on g.socio_id=s.id and g.estado='activo'
   where s.rol='socio' and s.estado<>'suspendido'));
end $$;
create function public.eq_socio(p_id uuid) returns jsonb language plpgsql security definer set search_path='' as $$
declare h date:=privado.hoy(); ok boolean;
begin
  perform privado.exige_equipo(); ok:=privado.permite(p_id);
  update public.mensajes set leido=now() where socio_id=p_id and not equipo and leido is null;
  return jsonb_build_object(
   'mensajes',(select coalesce(jsonb_agg(to_jsonb(m)-'socio_id' order by m.id),'[]') from (select * from public.mensajes where socio_id=p_id order by id desc limit 60) m),
   'historial',case when ok then (select coalesce(jsonb_agg(jsonb_build_object('id',p.id,'estado',p.estado,'desde',p.desde,'creado',p.creado,'t',p.ent->>'nota') order by p.id desc),'[]') from public.programas p where p.socio_id=p_id and p.estado<>'borrador') else '[]' end,
   'semanas',case when ok then (select coalesce(jsonb_agg(jsonb_build_object('d',substr(d.ruta,8),'chk',d.data->'chk','feel',d.data->>'feel') order by d.ruta),'[]') from public.docs d where d.socio_id=p_id and d.ruta like 'l/dias/%' and d.data is not null and substr(d.ruta,8)>=(h-90)::text and (d.data?'chk' or d.data?'feel')) else '[]' end,
   'comidas',case when ok then (select coalesce(jsonb_agg(jsonb_build_object('d',d.data->>'d','kg',d.data->'kg','ci',d.data->'ci','tg',d.data->'tg','w',d.data->'w',
       'k',(select round(sum(coalesce((e.value->>'k')::numeric,0))) from jsonb_each(case when jsonb_typeof(d.data->'e')='object' then d.data->'e' else '{}' end) e where jsonb_typeof(e.value)='object'),
       'p',(select round(sum(coalesce((e.value->>'p')::numeric,0))) from jsonb_each(case when jsonb_typeof(d.data->'e')='object' then d.data->'e' else '{}' end) e where jsonb_typeof(e.value)='object')) order by d.ruta),'[]')
     from public.docs d where d.socio_id=p_id and d.ruta like 'lists/days/%' and d.data is not null and substr(d.ruta,12)>=(h-90)::text) else '[]' end,
   'sesiones',case when ok then (select coalesce(jsonb_agg(d.data-'res' order by d.data->>'date' desc),'[]') from (select data from public.docs where socio_id=p_id and ruta like 'l/ses/%' and data is not null order by data->>'date' desc limit 40) d) else '[]' end);
end $$;
-- guarda una parte del borrador; tocarla le saca el visto bueno a esa parte
create function public.eq_programa(p_socio uuid,p_parte text,p_data jsonb,p_mensaje text default null) returns void language plpgsql security definer set search_path='' as $$
begin
  if p_parte not in('ent','nut') then raise exception 'Parte inválida'; end if;
  perform privado.exige_equipo(p_parte);
  if not privado.permite(p_socio) then raise exception 'La persona todavía no completó el cuestionario o retiró su permiso'; end if;
  if jsonb_typeof(p_data)<>'object' then raise exception 'Plan inválido'; end if;
  perform pg_advisory_xact_lock(hashtext('prog'||p_socio));
  if not exists(select 1 from public.programas where socio_id=p_socio and estado='borrador') then
    -- parte del plan vigente: la otra mitad sigue aprobada como estaba
    insert into public.programas(socio_id,ent,nut,ent_ok,ent_por,nut_ok,nut_por,mensaje)
      select p_socio,g.ent,g.nut,g.ent_ok,g.ent_por,g.nut_ok,g.nut_por,coalesce(g.mensaje,'') from (select 1) x left join public.programas g on g.socio_id=p_socio and g.estado='activo';
  end if;
  if p_parte='ent' then update public.programas set ent=p_data,ent_ok=null,ent_por=null,mensaje=coalesce(p_mensaje,mensaje),cambio=now() where socio_id=p_socio and estado='borrador';
  else update public.programas set nut=p_data,nut_ok=null,nut_por=null,mensaje=coalesce(p_mensaje,mensaje),cambio=now() where socio_id=p_socio and estado='borrador'; end if;
end $$;
-- aprobar: cuando están las dos partes, el plan nuevo reemplaza al anterior y el socio lo recibe
create function public.eq_aprobar(p_socio uuid,p_parte text,p_cambio timestamptz) returns text language plpgsql security definer set search_path='' as $$
declare b public.programas; q text; n text;
begin
  if p_parte not in('ent','nut') then raise exception 'Parte inválida'; end if;
  perform privado.exige_equipo(p_parte);
  if not privado.permite(p_socio) then raise exception 'La persona retiró su permiso'; end if;
  perform pg_advisory_xact_lock(hashtext('prog'||p_socio));
  select * into b from public.programas where socio_id=p_socio and estado='borrador';
  if b.id is null or (p_parte='ent' and b.ent is null) or (p_parte='nut' and b.nut is null) then raise exception 'No hay un borrador para aprobar'; end if;
  if date_trunc('milliseconds',b.cambio)<>date_trunc('milliseconds',p_cambio) then raise exception 'Otra persona cambió este plan recién. Revisalo de nuevo antes de aprobar.'; end if;
  if p_parte='ent' then update public.programas set ent_ok=now(),ent_por=auth.uid() where id=b.id returning * into b;
  else update public.programas set nut_ok=now(),nut_por=auth.uid() where id=b.id returning * into b; end if;
  select nombre into q from public.socios where id=auth.uid(); select nombre into n from public.socios where id=p_socio;
  insert into public.registro(quien,que,sobre) values(q,case p_parte when 'ent' then 'Aprobó el entrenamiento' else 'Aprobó la nutrición' end,n);
  if b.ent_ok is null or b.nut_ok is null then return 'parcial'; end if;
  update public.programas set estado='archivado' where socio_id=p_socio and estado='activo';
  update public.programas set estado='activo',desde=privado.hoy() where id=b.id;
  return 'activo';
end $$;
create function public.eq_msj(p_socio uuid,p_texto text) returns void language plpgsql security definer set search_path='' as $$
begin
  perform privado.exige_equipo();
  insert into public.mensajes(socio_id,equipo,autor,texto) select p_socio,true,(select nombre from public.socios where id=auth.uid()),trim(p_texto) where exists(select 1 from public.socios where id=p_socio);
end $$;

-- para la revisión con IA: solo el cuestionario, y solo con permiso vigente
create function public.srv_ficha(p_id uuid) returns jsonb language sql stable security definer set search_path='' as $$ select f.datos from public.fichas f where f.socio_id=p_id and f.permiso is not null and f.enviada is not null $$;

revoke execute on all functions in schema public from public, anon;
revoke execute on all functions in schema privado from public, anon;
grant execute on function privado.rol(), privado.equipo(), privado.exige_equipo(text), privado.permite(uuid) to authenticated;
grant execute on function public.ficha_guardar(jsonb,boolean,text), public.ficha_retirar(), public.msj_enviar(text), public.msj_leidos(), public.eq_todo(), public.eq_socio(uuid), public.eq_programa(uuid,text,jsonb,text), public.eq_aprobar(uuid,text,timestamptz), public.eq_msj(uuid,text) to authenticated;
revoke execute on function public.srv_ficha(uuid) from authenticated;
grant execute on function public.srv_ficha(uuid) to service_role;
