-- KOENA Deporte y Salud: socios, cuotas, avisos y datos personales de entrenamiento.
create schema if not exists privado;
revoke all on schema privado from public, anon;
grant usage on schema privado to authenticated, service_role;

create table public.planes(
  id bigint generated always as identity primary key,
  nombre text not null check(length(trim(nombre)) between 1 and 60),
  precio numeric(12,2) not null default 0 check(precio>=0),
  veces int check(veces between 1 and 14),
  activo boolean not null default true
);
create table public.socios(
  id uuid primary key references auth.users(id) on delete cascade,
  nombre text not null check(length(trim(nombre)) between 2 and 80),
  email text not null unique,
  telefono text not null default '' check(length(telefono)<=30),
  estado text not null default 'pendiente' check(estado in('pendiente','activo','suspendido')),
  rol text not null default 'socio' check(rol in('socio','admin')),
  plan_id bigint references public.planes(id) on delete set null,
  vence date,
  apto_vence date,
  debe_cambiar boolean not null default false,
  pide_clave timestamptz,
  acepto timestamptz,
  alta timestamptz not null default now(),
  ultimo timestamptz
);
create index on public.socios(plan_id);
-- notas internas: van aparte porque el socio puede leer su propia ficha
create table public.notas(
  socio_id uuid primary key references public.socios(id) on delete cascade,
  texto text not null default '' check(length(texto)<=2000)
);
create table public.pagos(
  id bigint generated always as identity primary key,
  socio_id uuid references public.socios(id) on delete set null,
  nombre text not null,
  monto numeric(12,2) not null check(monto>=0),
  medio text not null check(medio in('efectivo','transferencia','tarjeta','mercadopago','otro')),
  fecha date not null default (now() at time zone 'America/Argentina/Buenos_Aires')::date,
  hasta date not null,
  detalle text not null default '' check(length(detalle)<=200),
  anulado timestamptz,
  por uuid references auth.users(id) on delete set null
);
create index on public.pagos(socio_id);
create index on public.pagos(por);
create table public.avisos(
  id bigint generated always as identity primary key,
  titulo text not null check(length(trim(titulo)) between 1 and 80),
  texto text not null default '' check(length(texto)<=600),
  hasta date,
  creado timestamptz not null default now()
);
-- entrenamientos, comidas y medidas: solo los ve su dueño. data nula = borrado.
create table public.docs(
  socio_id uuid not null references public.socios(id) on delete cascade,
  ruta text not null check(ruta ~ '^[a-z]+(/[a-z]+)?(/[A-Za-z0-9_-]{1,60})?$'),
  data jsonb check(pg_column_size(data)<400000),
  cambio timestamptz not null default clock_timestamp(),
  primary key(socio_id,ruta)
);
create index on public.docs(socio_id,cambio);
create table public.registro(
  id bigint generated always as identity primary key,
  cuando timestamptz not null default now(),
  quien text not null default '',
  que text not null,
  sobre text not null default ''
);
create table privado.intentos(clave text not null, cuando timestamptz not null default now());
create index on privado.intentos(clave,cuando);

-- ---------- permisos ----------
create function privado.es_admin() returns boolean language sql stable security definer set search_path='' as
$$ select exists(select 1 from public.socios s where s.id=(select auth.uid()) and s.rol='admin' and s.estado='activo' and not s.debe_cambiar) $$;
create function privado.activo() returns boolean language sql stable security definer set search_path='' as
$$ select exists(select 1 from public.socios s where s.id=(select auth.uid()) and s.estado='activo' and not s.debe_cambiar) $$;
create function privado.hoy() returns date language sql stable set search_path='' as
$$ select (now() at time zone 'America/Argentina/Buenos_Aires')::date $$;

alter table public.planes enable row level security;
alter table public.socios enable row level security;
alter table public.notas enable row level security;
alter table public.pagos enable row level security;
alter table public.avisos enable row level security;
alter table public.docs enable row level security;
alter table public.registro enable row level security;
alter table privado.intentos enable row level security;
revoke all on all tables in schema public from anon, authenticated;
grant select on public.planes, public.socios, public.notas, public.pagos, public.avisos, public.docs, public.registro to authenticated;
grant insert, update on public.planes, public.notas, public.avisos, public.docs, public.pagos to authenticated;
grant update on public.socios to authenticated;
grant delete on public.avisos to authenticated;
grant all on all tables in schema public to service_role;

create policy planes_ver on public.planes for select to authenticated using((select privado.activo()));
create policy planes_alta on public.planes for insert to authenticated with check((select privado.es_admin()));
create policy planes_mod on public.planes for update to authenticated using((select privado.es_admin())) with check((select privado.es_admin()));
create policy socios_ver on public.socios for select to authenticated using(id=(select auth.uid()) or (select privado.es_admin()));
create policy socios_mod on public.socios for update to authenticated using((select privado.es_admin())) with check((select privado.es_admin()));
create policy notas_ver on public.notas for select to authenticated using((select privado.es_admin()));
create policy notas_alta on public.notas for insert to authenticated with check((select privado.es_admin()));
create policy notas_mod on public.notas for update to authenticated using((select privado.es_admin())) with check((select privado.es_admin()));
create policy pagos_ver on public.pagos for select to authenticated using(socio_id=(select auth.uid()) or (select privado.es_admin()));
create policy pagos_alta on public.pagos for insert to authenticated with check((select privado.es_admin()) and por=(select auth.uid()));
create policy pagos_mod on public.pagos for update to authenticated using((select privado.es_admin())) with check((select privado.es_admin()));
create policy avisos_ver on public.avisos for select to authenticated using((select privado.activo()));
create policy avisos_alta on public.avisos for insert to authenticated with check((select privado.es_admin()));
create policy avisos_mod on public.avisos for update to authenticated using((select privado.es_admin())) with check((select privado.es_admin()));
create policy avisos_baja on public.avisos for delete to authenticated using((select privado.es_admin()));
create policy docs_ver on public.docs for select to authenticated using(socio_id=(select auth.uid()) and (select privado.activo()));
create policy docs_alta on public.docs for insert to authenticated with check(socio_id=(select auth.uid()) and (select privado.activo()));
create policy docs_mod on public.docs for update to authenticated using(socio_id=(select auth.uid()) and (select privado.activo())) with check(socio_id=(select auth.uid()));
create policy registro_ver on public.registro for select to authenticated using((select privado.es_admin()));

-- ---------- cada cuenta nueva nace pendiente ----------
create function privado.cuenta_nueva() returns trigger language plpgsql security definer set search_path='' as $$
begin
  insert into public.socios(id,nombre,email,telefono,acepto) values(new.id,
    coalesce(nullif(left(trim(new.raw_user_meta_data->>'nombre'),80),''),split_part(new.email,'@',1)||' '),
    lower(new.email), left(coalesce(new.raw_user_meta_data->>'telefono',''),30),
    case when new.raw_user_meta_data->>'acepto'='si' then now() end);
  return new;
end $$;
create trigger koena_cuenta_nueva after insert on auth.users for each row execute function privado.cuenta_nueva();

-- siempre queda un admin, y todo cambio administrativo deja rastro
create function privado.cuida_socios() returns trigger language plpgsql security definer set search_path='' as $$
declare q text; t text:='';
begin
  if new.id<>old.id or new.email<>old.email and auth.uid() is not null then raise exception 'El email no se cambia desde acá'; end if;
  if old.rol='admin' and old.estado='activo' and (new.rol<>'admin' or new.estado<>'activo')
     and not exists(select 1 from public.socios where rol='admin' and estado='activo' and id<>old.id) then
    raise exception 'Tiene que quedar al menos un administrador activo'; end if;
  select nombre into q from public.socios where id=auth.uid();
  if new.estado<>old.estado then t:=t||'Estado: '||old.estado||' → '||new.estado||'. '; end if;
  if new.rol<>old.rol then t:=t||'Rol: '||old.rol||' → '||new.rol||'. '; end if;
  if new.plan_id is distinct from old.plan_id then t:=t||'Cambió el plan. '; end if;
  if new.vence is distinct from old.vence then t:=t||'Vence: '||coalesce(to_char(new.vence,'DD/MM/YYYY'),'sin fecha')||'. '; end if;
  if new.apto_vence is distinct from old.apto_vence then t:=t||'Apto médico: '||coalesce(to_char(new.apto_vence,'DD/MM/YYYY'),'sin fecha')||'. '; end if;
  if (new.nombre,new.telefono) is distinct from (old.nombre,old.telefono) then t:=t||'Cambió nombre o teléfono. '; end if;
  if t<>'' then insert into public.registro(quien,que,sobre) values(coalesce(q,'Sistema'),trim(t),new.nombre); end if;
  return new;
end $$;
create trigger koena_cuida before update on public.socios for each row execute function privado.cuida_socios();
create function privado.rastro_pago() returns trigger language plpgsql security definer set search_path='' as $$
declare q text;
begin
  select nombre into q from public.socios where id=auth.uid();
  if tg_op='INSERT' then insert into public.registro(quien,que,sobre) values(coalesce(q,'Sistema'),'Cobró $'||trim(to_char(new.monto,'999999990'))||' ('||new.medio||')',new.nombre);
  elsif new.anulado is not null and old.anulado is null then insert into public.registro(quien,que,sobre) values(coalesce(q,'Sistema'),'Anuló un pago de $'||trim(to_char(new.monto,'999999990')),new.nombre); end if;
  return new;
end $$;
create trigger koena_rastro_pago after insert or update on public.pagos for each row execute function privado.rastro_pago();

-- ---------- lo que usa el socio ----------
create function public.mi_cuenta() returns jsonb language plpgsql security definer set search_path='' as $$
declare s public.socios; u uuid:=auth.uid(); act boolean;
begin
  update public.socios set ultimo=now() where id=u and (ultimo is null or ultimo<now()-interval '10 minutes');
  select * into s from public.socios where id=u;
  if s.id is null then return null; end if;
  act:=s.estado='activo' and not s.debe_cambiar;
  return jsonb_build_object('id',s.id,'nombre',s.nombre,'email',s.email,'telefono',s.telefono,'estado',s.estado,'rol',s.rol,'debe_cambiar',s.debe_cambiar,'vence',s.vence,'apto_vence',s.apto_vence,'hoy',privado.hoy(),
    'plan',(select p.nombre from public.planes p where p.id=s.plan_id),
    'pagos',(select coalesce(jsonb_agg(jsonb_build_object('fecha',g.fecha,'monto',g.monto,'hasta',g.hasta) order by g.fecha desc,g.id desc),'[]') from (select * from public.pagos where socio_id=u and anulado is null order by fecha desc,id desc limit 12) g),
    'avisos',case when act then (select coalesce(jsonb_agg(jsonb_build_object('id',a.id,'titulo',a.titulo,'texto',a.texto) order by a.id desc),'[]') from public.avisos a where a.hasta is null or a.hasta>=privado.hoy()) else '[]' end);
end $$;
create function public.mis_datos(p_nombre text,p_telefono text) returns void language plpgsql security definer set search_path='' as $$
begin
  if not privado.activo() then raise exception 'Cuenta sin acceso'; end if;
  update public.socios set nombre=trim(p_nombre),telefono=trim(p_telefono) where id=auth.uid();
end $$;
create function public.docs_traer(p_desde timestamptz default null) returns jsonb language sql stable security invoker set search_path='' as $$
  select jsonb_build_object('hasta',now(),'docs',coalesce((select jsonb_agg(jsonb_build_object('r',ruta,'d',data)) from public.docs where socio_id=(select auth.uid()) and (p_desde is null or cambio>p_desde-interval '15 seconds')),'[]')) $$;
create function public.docs_guardar(p_ruta text,p_data jsonb) returns void language plpgsql security invoker set search_path='' as $$
begin
  insert into public.docs(socio_id,ruta,data) values(auth.uid(),p_ruta,nullif(p_data,'null'::jsonb))
  on conflict(socio_id,ruta) do update set data=excluded.data,cambio=clock_timestamp();
end $$;

-- ---------- lo que usa el panel: corre con los permisos de quien llama ----------
create function privado.exige_admin() returns void language plpgsql stable set search_path='' as
$$ begin if not privado.es_admin() then raise exception 'Solo para administradores' using errcode='42501'; end if; end $$;
create function public.adm_todo() returns jsonb language plpgsql stable security invoker set search_path='' as $$
declare h date:=privado.hoy();
begin
  perform privado.exige_admin();
  return jsonb_build_object('hoy',h,
   'socios',(select coalesce(jsonb_agg(to_jsonb(s)||jsonb_build_object('nota',coalesce(n.texto,'')) order by s.nombre),'[]') from public.socios s left join public.notas n on n.socio_id=s.id),
   'planes',(select coalesce(jsonb_agg(to_jsonb(p) order by p.id),'[]') from public.planes p),
   'pagos',(select coalesce(jsonb_agg(to_jsonb(g)-'por' order by g.fecha desc,g.id desc),'[]') from (select * from public.pagos order by fecha desc,id desc limit 1000) g),
   'mes',(select coalesce(sum(monto),0) from public.pagos where anulado is null and fecha>=date_trunc('month',h)::date),
   'avisos',(select coalesce(jsonb_agg(to_jsonb(a) order by a.id desc),'[]') from public.avisos a),
   'registro',(select coalesce(jsonb_agg(to_jsonb(r) order by r.id desc),'[]') from (select * from public.registro order by id desc limit 200) r));
end $$;
create function public.adm_socio(p_id uuid,p jsonb) returns void language plpgsql security invoker set search_path='' as $$
begin
  perform privado.exige_admin();
  if p_id=auth.uid() and (p?'rol' or p?'estado') then raise exception 'Tu propio rol y estado los cambia otro administrador'; end if;
  update public.socios set
    nombre=case when p?'nombre' then trim(p->>'nombre') else nombre end,
    telefono=case when p?'telefono' then trim(p->>'telefono') else telefono end,
    estado=coalesce(p->>'estado',estado), rol=coalesce(p->>'rol',rol),
    plan_id=case when p?'plan_id' then nullif(p->>'plan_id','')::bigint else plan_id end,
    vence=case when p?'vence' then nullif(p->>'vence','')::date else vence end,
    apto_vence=case when p?'apto_vence' then nullif(p->>'apto_vence','')::date else apto_vence end
  where id=p_id;
  if not found then raise exception 'Ese socio ya no existe'; end if;
  if p?'nota' then insert into public.notas(socio_id,texto) values(p_id,p->>'nota') on conflict(socio_id) do update set texto=excluded.texto; end if;
end $$;
create function public.adm_pago(p_socio uuid,p_monto numeric,p_medio text,p_fecha date,p_hasta date,p_detalle text) returns void language plpgsql security invoker set search_path='' as $$
begin
  perform privado.exige_admin();
  insert into public.pagos(socio_id,nombre,monto,medio,fecha,hasta,detalle,por) select s.id,s.nombre,p_monto,p_medio,p_fecha,p_hasta,coalesce(p_detalle,''),auth.uid() from public.socios s where s.id=p_socio;
  if not found then raise exception 'Ese socio ya no existe'; end if;
  update public.socios set vence=p_hasta where id=p_socio;
end $$;
create function public.adm_anular(p_id bigint) returns void language plpgsql security invoker set search_path='' as $$
declare g public.pagos;
begin
  perform privado.exige_admin();
  update public.pagos set anulado=now() where id=p_id and anulado is null returning * into g;
  if g.id is null then raise exception 'Ese pago ya estaba anulado'; end if;
  update public.socios set vence=(select max(hasta) from public.pagos where socio_id=g.socio_id and anulado is null) where id=g.socio_id and vence=g.hasta;
end $$;
create function public.adm_plan(p_id bigint,p_nombre text,p_precio numeric,p_veces int,p_activo boolean) returns void language plpgsql security invoker set search_path='' as $$
begin
  perform privado.exige_admin();
  if p_id is null then insert into public.planes(nombre,precio,veces) values(trim(p_nombre),p_precio,p_veces);
  else update public.planes set nombre=trim(p_nombre),precio=p_precio,veces=p_veces,activo=p_activo where id=p_id; end if;
end $$;
create function public.adm_aviso(p_titulo text,p_texto text,p_hasta date) returns void language plpgsql security invoker set search_path='' as $$
begin perform privado.exige_admin(); insert into public.avisos(titulo,texto,hasta) values(trim(p_titulo),trim(p_texto),p_hasta); end $$;
create function public.adm_aviso_baja(p_id bigint) returns void language plpgsql security invoker set search_path='' as $$
begin perform privado.exige_admin(); delete from public.avisos where id=p_id; end $$;

-- ---------- solo para el servicio de contraseñas ----------
create function public.srv_limite(p_clave text,p_max int,p_min int) returns boolean language plpgsql security definer set search_path='' as $$
declare n int;
begin
  perform pg_advisory_xact_lock(hashtext(p_clave));
  delete from privado.intentos where cuando<now()-interval '1 day';
  select count(*) into n from privado.intentos where clave=p_clave and cuando>now()-make_interval(mins=>p_min);
  if n>=p_max then return false; end if;
  insert into privado.intentos(clave) values(p_clave); return true;
end $$;
create function public.srv_cerrar_sesiones(p_id uuid) returns void language sql security definer set search_path='' as $$ delete from auth.sessions where user_id=p_id $$;
create function public.srv_quien(p_id uuid) returns jsonb language sql stable security definer set search_path='' as $$ select to_jsonb(s) from public.socios s where id=p_id $$;
create function public.srv_marcar(p_id uuid,p jsonb) returns void language plpgsql security definer set search_path='' as $$
begin update public.socios set debe_cambiar=coalesce((p->>'debe_cambiar')::boolean,debe_cambiar),pide_clave=case when p?'limpia' then null else pide_clave end,estado=coalesce(p->>'estado',estado) where id=p_id; end $$;
create function public.srv_pide(p_email text) returns void language sql security definer set search_path='' as $$ update public.socios set pide_clave=now() where email=lower(trim(p_email)) and estado<>'suspendido' $$;
create function public.srv_rastro(p_quien text,p_que text,p_sobre text) returns void language sql security definer set search_path='' as $$ insert into public.registro(quien,que,sobre) values(p_quien,p_que,p_sobre) $$;

revoke execute on all functions in schema public from public, anon, authenticated;
revoke execute on all functions in schema privado from public, anon;
grant execute on function privado.es_admin(), privado.activo(), privado.hoy(), privado.exige_admin() to authenticated;
grant execute on function public.mi_cuenta(), public.mis_datos(text,text), public.docs_traer(timestamptz), public.docs_guardar(text,jsonb),
  public.adm_todo(), public.adm_socio(uuid,jsonb), public.adm_pago(uuid,numeric,text,date,date,text), public.adm_anular(bigint), public.adm_plan(bigint,text,numeric,int,boolean), public.adm_aviso(text,text,date), public.adm_aviso_baja(bigint) to authenticated;
grant execute on function public.srv_limite(text,int,int), public.srv_cerrar_sesiones(uuid), public.srv_quien(uuid), public.srv_marcar(uuid,jsonb), public.srv_pide(text), public.srv_rastro(text,text,text) to service_role;
