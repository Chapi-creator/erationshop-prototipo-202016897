const root = document.getElementById('root');
const toastBox = document.getElementById('toast');

const icon = (n, c = '') => `<svg class="icon ${c}"><use href="#i-${n}"/></svg>`;
const badge = (t, c = 'green') => `<span class="badge badge-${c}">${t}</span>`;
const stat = (ic, lbl, val, hint, c = '') => `<div class="stat-card"><div class="stat-icon ${c}">${icon(ic)}</div><div><div class="lbl">${lbl}</div><div class="val">${val}</div><div class="hint">${hint}</div></div></div>`;
const note = (t, amber = false) => `<div class="note ${amber ? 'amber' : ''}">${t}</div>`;
const pin = (left, top, label, color = '', active = false, ic = 'store') => `<button class="pin ${active ? 'active' : ''}" style="left:${left};top:${top}"><span class="pin-dot ${color}">${icon(ic)}</span><span class="pin-label">${label}</span></button>`;
const mapTools = `<div class="map-tools"><button class="map-tool">${icon('plus', 'icon-sm')}</button><button class="map-tool">${icon('nav', 'icon-sm')}</button></div>`;

const state = { role: 'beneficiario', screen: 'login', cart: 4 };

const meta = {
  beneficiario: ['Inicio', 'Resumen de tu ración y tiendas cercanas'],
  tienda: ['Tiendas', 'Compra tu ración en línea'],
  carrito: ['Carrito', 'Revisa y confirma tu pedido'],
  seguimiento: ['Seguimiento', 'Estado de tu pedido'],
  quejas: ['Quejas', 'Foro de atención al beneficiario'],
  comerciante: ['Panel de la tienda', 'Ración Central · Suba'],
  productos: ['Productos y stock', 'Gestiona tu inventario y publicidad'],
  admin: ['Panel general', 'Monitoreo del sistema e-Ration Shop']
};
const roles = { beneficiario: 'Beneficiario', comerciante: 'Comerciante', admin: 'Administrador' };
const screenRole = { beneficiario: 'beneficiario', tienda: 'beneficiario', carrito: 'beneficiario', seguimiento: 'beneficiario', quejas: 'beneficiario', comerciante: 'comerciante', productos: 'comerciante', admin: 'admin' };

const products = [
  { n: 'Arroz blanco', w: 'Bolsa de 10 kg', p: 'Incluido en tu ración', covered: true, stock: '240 bolsas disponibles', low: false },
  { n: 'Trigo integral', w: 'Bolsa de 10 kg', p: 'Incluido en tu ración', covered: true, stock: '180 bolsas disponibles', low: false },
  { n: 'Azúcar refinada', w: 'Bolsa de 5 kg', p: 'Incluido en tu ración', covered: true, stock: '96 bolsas disponibles', low: false },
  { n: 'Aceite de mostaza', w: 'Botella de 1 L', p: '$8.000', covered: false, stock: '34 unidades', low: true },
  { n: 'Lentejas', w: 'Bolsa de 2 kg', p: '$6.500', covered: false, stock: '72 bolsas disponibles', low: false },
  { n: 'Sal yodada', w: 'Paquete de 1 kg', p: '$2.000', covered: false, stock: '120 paquetes', low: false }
];

let complaints = [
  { t: 'Stock no actualizado en la tienda', s: 'Abierta', c: 'red', d: 'La aplicación mostraba arroz disponible, pero al llegar la tienda no tenía existencias.', id: '#Q-1051', date: 'Hoy, 9:40 a.m.', shop: 'Ración Central' },
  { t: 'Demora en la entrega del pedido #ER-2011', s: 'En revisión', c: 'amber', d: 'El pedido estaba programado para las 9:00 a.m. y llegó a las 2:30 p.m. sin aviso.', id: '#Q-1042', date: 'Ayer, 6:12 p.m.', shop: 'Logística PDS' },
  { t: 'Producto en mal estado', s: 'Resuelta', c: 'green', d: 'La bolsa de lentejas llegó abierta. La tienda repuso el producto al día siguiente.', id: '#Q-1036', date: '2 dic 2026', shop: 'Ración La Esperanza' }
];

function toast(msg, amber = false) {
  const el = document.createElement('div');
  el.className = `toast ${amber ? 'amber' : ''}`;
  el.textContent = msg;
  toastBox.appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

function loginScreen() {
  return `<div class="login-screen active">
    <div class="login-left">
      <div class="login-brand"><div class="mark">eR</div><div><strong>e-Ration Shop</strong><span>Sistema PDS · India</span></div></div>
      <div class="login-copy">
        <span class="pill-light">${icon('shield', 'icon-sm')} Distribución justa y transparente</span>
        <h1>La ración de tu familia, <em>sin filas</em> y sin intermediarios.</h1>
        <p>Consulta tu tarjeta, reserva productos de tu tienda asignada, paga en línea y sigue tu entrega desde cualquier dispositivo.</p>
        <div class="login-features">
          <div class="login-feature"><div class="ficon">${icon('shield', 'icon-sm')}</div><div><strong>Aadhaar + OTP</strong><span>Acceso seguro para beneficiarios y comerciantes.</span></div></div>
          <div class="login-feature"><div class="ficon">${icon('pin', 'icon-sm')}</div><div><strong>Tiendas en el mapa</strong><span>Horarios, stock y categoría de tu ración.</span></div></div>
          <div class="login-feature"><div class="ficon">${icon('wallet', 'icon-sm')}</div><div><strong>Pago PayTM o contra entrega</strong><span>Elige cómo pagar y recibe en tu puerta.</span></div></div>
        </div>
      </div>
      <div class="login-footer"><span>Prototipo de alta fidelidad · Diseño de software 202016897</span><span>UNAD · ECBTI · 2026</span></div>
    </div>
    <div class="login-right">
      <div class="login-card">
        <h2>Bienvenido de nuevo</h2>
        <p class="sub">Ingresa con tu número de Aadhaar y el código OTP.</p>
        <div class="role-tabs">
          <button class="role-tab ${state.role === 'beneficiario' ? 'active' : ''}" data-role="beneficiario">Beneficiario</button>
          <button class="role-tab ${state.role === 'comerciante' ? 'active' : ''}" data-role="comerciante">Comerciante</button>
          <button class="role-tab ${state.role === 'admin' ? 'active' : ''}" data-role="admin">Administrador</button>
        </div>
        <div class="auth-field"><label>Número de Aadhaar</label><div class="input-wrap">${icon('card')}<input value="1234 5678 9012" inputmode="numeric"></div></div>
        <div class="auth-field"><label>Código OTP</label><div class="otp-row"><div class="input-wrap">${icon('lock')}<input value="482913" inputmode="numeric"></div><button class="btn btn-ghost" id="otpBtn">Reenviar</button></div></div>
        <div class="login-meta"><label class="check"><input type="checkbox" checked> Recordar este dispositivo</label><a href="#" class="link" onclick="return false">¿Necesitas ayuda?</a></div>
        <button class="btn btn-primary btn-block" id="loginBtn">Ingresar al sistema ${icon('arrow', 'icon-sm')}</button>
        <div class="demo-note"><b>Demo:</b> usa cualquier Aadhaar de 12 dígitos. El OTP ya está precargado para facilitar la validación del prototipo.</div>
        <p class="login-legal">Al continuar aceptas las condiciones de uso del sistema PDS.<br>Prototipo académico sin datos reales.</p>
      </div>
    </div>
  </div>`;
}

function navGroup(role, active) {
  const groups = {
    beneficiario: [['beneficiario', 'beneficiario', 'grid', 'Inicio'], ['tienda', 'tienda', 'store', 'Tiendas'], ['carrito', 'carrito', 'cart', `Mi carrito <span class="nav-badge">${state.cart}</span>`], ['seguimiento', 'seguimiento', 'truck', 'Seguimiento'], ['quejas', 'quejas', 'msg', 'Quejas']],
    comerciante: [['comerciante', 'comerciante', 'grid', 'Panel de la tienda'], ['productos', 'productos', 'box', 'Productos y stock'], ['comerciante', 'pedidos', 'truck', 'Pedidos']],
    admin: [['admin', 'admin', 'grid', 'Panel general'], ['admin', 'admin-shops', 'store', 'Tiendas'], ['admin', 'admin-complaints', 'msg', 'Quejas'], ['admin', 'admin-users', 'users', 'Usuarios']]
  };
  return `<div class="nav-group"><span class="nav-label">${roles[role]}</span>${groups[role].map(([s, key, ic, t]) => `<a href="#" class="nav-item ${active === key ? 'active' : ''}" data-screen="${s}">${icon(ic)} ${t}</a>`).join('')}</div>`;
}

function shell(role, active, content) {
  const [title, sub] = meta[active];
  return `<div class="app">
    <aside class="sidebar" id="sidebar">
      <div class="brand"><div class="brand-mark">eR</div><div class="brand-text"><strong>e-Ration Shop</strong><span>PDS · India</span></div></div>
      <div class="role-chip">${icon('leaf', 'icon-sm')} ${roles[role]}</div>
      ${navGroup(role, active)}
      <div class="sidebar-foot"><div class="user-card"><div class="avatar">BC</div><div><strong>Breyner Cuevas</strong><span>${roles[role]}</span></div>${icon('logout', 'icon-sm')}</div></div>
    </aside>
    <div class="main">
      <header class="topbar">
        <div class="flex gap10"><button class="icon-btn hamburger" id="menuBtn">${icon('menu')}</button><div><h1>${title}</h1><p>${sub}</p></div></div>
        <div class="topbar-right">
          <div class="topbar-search">${icon('search', 'icon-sm')}<input placeholder="Buscar tienda, producto o pedido"></div>
          <button class="icon-btn">${icon('bell')}<span class="dot"></span></button>
          <div class="topbar-avatar"><div class="avatar">BC</div><div><strong>Breyner Cuevas</strong><span>${roles[role]}</span></div></div>
        </div>
      </header>
      <main class="content"><section class="screen active" id="screen-${active}">${content}</section></main>
    </div>
  </div>`;
}

function pageHead(eyebrow, title, text, actions = '') {
  return `<div class="page-head"><div>${eyebrow ? `<span class="eyebrow">${eyebrow}</span>` : ''}<h2>${title}</h2><p>${text}</p></div>${actions ? `<div class="head-actions">${actions}</div>` : ''}</div>`;
}

function mapBlock(extra = '') {
  return `<div class="map" ${extra}>
    <div class="map-grid"></div>
    <span class="map-label" style="left:8%;top:14%">Suba</span><span class="map-label" style="right:10%;top:20%">Usaquén</span><span class="map-label" style="left:14%;bottom:18%">Engativá</span>
    ${pin('38%', '44%', 'Ración Central', '', true)}
    ${pin('66%', '34%', 'La Esperanza', 'amber')}
    ${pin('55%', '66%', 'El Porvenir', 'red')}
    ${mapTools}
    <div class="map-legend"><span><i style="background:var(--green-600)"></i>Stock alto</span><span><i style="background:var(--amber-500)"></i>Stock medio</span><span><i style="background:var(--red)"></i>Stock bajo</span></div>
  </div>`;
}

function shopRow(name, addr, stock, color, btn = 'Comprar') {
  return `<div class="shop-row"><div class="shop-thumb">${icon('store')}</div><div style="flex:1"><strong>${name}</strong><span>${addr}</span></div>${badge(stock, color)}<button class="btn ${btn === 'Ver' ? 'btn-ghost' : 'btn-soft'} btn-sm" data-screen="tienda">${btn}</button></div>`;
}

function viewBeneficiario() {
  return `${pageHead(icon('leaf', 'icon-sm') + ' Panel del beneficiario', 'Hola, Breyner', 'Tu ración de diciembre está disponible. Revisa el stock de tu tienda y confirma tu pedido antes del 12 de diciembre.', `<button class="btn btn-ghost" data-screen="quejas">${icon('msg', 'icon-sm')} Reportar</button><button class="btn btn-primary" data-screen="tienda">Nuevo pedido ${icon('arrow', 'icon-sm')}</button>`)}
    <div class="stat-grid">
      ${stat('package', 'Ración mensual', '35 kg', '<b>100%</b> asignada')}
      ${stat('calendar', 'Próxima entrega', '12 dic', 'Franja 8:00 – 12:00', 'amber')}
      ${stat('store', 'Tienda asignada', '<span style="font-size:15px">Ración Central</span>', 'Suba · 1.2 km', 'blue')}
      ${stat('rupee', 'Ahorro estimado', '$42.000', 'vs. precio de mercado')}
    </div>
    <div class="grid-2">
      <div class="card card-pad">
        <div class="card-head"><div><h3>Tiendas cercanas</h3><p>Disponibilidad actualizada hace 5 minutos</p></div><button class="btn btn-ghost btn-sm">${icon('filter', 'icon-sm')} Filtrar</button></div>
        ${mapBlock()}
        <div class="mt12">
          ${shopRow('Ración Central · Suba', 'Cra. 92 #145-20 · Abierta hasta 6:00 p.m.', 'Stock alto', 'green')}
          ${shopRow('Ración La Esperanza', 'Cl. 147 #86-40 · Abierta hasta 5:00 p.m.', 'Stock medio', 'amber')}
          ${shopRow('Ración El Porvenir', 'Av. Suba #112-08 · Cerrada', 'Stock bajo', 'red', 'Ver')}
        </div>
      </div>
      <div>
        <div class="card card-pad mb16">
          <div class="card-head"><div><h3>Notificaciones</h3><p>Últimas actualizaciones</p></div>${badge('3 nuevas', 'green')}</div>
          <div class="notif"><div class="notif-icon">${icon('box', 'icon-sm')}</div><div><strong>Llegó el arroz y el trigo a tu tienda</strong><span>Hace 20 minutos · Ración Central</span></div></div>
          <div class="notif"><div class="notif-icon" style="background:var(--amber-100);color:#92400e">${icon('clock', 'icon-sm')}</div><div><strong>Tu entrega está programada para el 12 de diciembre</strong><span>Hace 2 horas · Logística PDS</span></div></div>
          <div class="notif"><div class="notif-icon" style="background:var(--blue-100);color:var(--blue)">${icon('msg', 'icon-sm')}</div><div><strong>Respuesta a tu queja #Q-1042</strong><span>Ayer · Administración regional</span></div></div>
        </div>
        <div class="card card-pad">
          <div class="card-head"><div><h3>Tu tarjeta de ración</h3><p>Datos verificados con Aadhaar</p></div><span style="color:var(--green-700)">${icon('shield')}</span></div>
          <div class="id-card"><div class="id-top"><span>Ration Card · PDS</span><span class="badge" style="background:rgba(255,255,255,.14);color:#d9f3e5">Activa</span></div><h4>PHH · 4821 9037 2210</h4><p>Breyner Stik Cuevas Silva</p><div class="id-meta"><div><span>Categoría</span><b>PHH</b></div><div><span>Región</span><b>Bogotá D.C.</b></div><div><span>Miembros</span><b>4</b></div></div></div>
          ${note('Tu categoría PHH prioriza la asignación de granos y aceite. Si tus datos cambian, actualízalos en tu oficina local.')}
        </div>
      </div>
    </div>`;
}

function productCard(p) {
  return `<div class="product"><div class="product-thumb" ${p.covered ? '' : 'style="background:var(--amber-100);color:#92400e"'}">${icon(p.covered ? 'package' : 'leaf')}</div><div style="flex:1"><strong>${p.n}</strong><span>${p.w}</span><div class="price ${p.covered ? 'covered' : ''}">${p.p}</div><div class="mini-stock ${p.low ? 'low' : ''}"><i></i> ${p.stock}</div></div><button class="btn btn-soft btn-sm add-cart">Agregar</button></div>`;
}

function viewTienda() {
  return `<div class="breadcrumb"><a href="#" data-screen="beneficiario">Inicio</a> / <a href="#" data-screen="beneficiario">Tiendas</a> / <b>Ración Central · Suba</b></div>
    <div class="page-head"><div class="flex gap12" style="align-items:flex-start"><div class="avatar-lg">${icon('store', 'icon-lg')}</div><div><div class="flex gap8 wrap"><h2 style="margin:0">Ración Central · Suba</h2>${badge('<span class="badge-dot"></span>Abierta', 'green')}</div><p class="mt8" style="margin-bottom:4px">Cra. 92 #145-20, Suba · Bogotá D.C. · <span class="stars">★★★★★</span> 4.8 (126)</p><p style="margin:0">${icon('clock', 'icon-sm')} Lun–Sáb 7:00 a.m. – 6:00 p.m. · ${icon('phone', 'icon-sm')} +91 98765 43210</p></div></div><div class="head-actions"><button class="btn btn-ghost">${icon('phone', 'icon-sm')} Llamar</button><button class="btn btn-ghost">${icon('nav', 'icon-sm')} Cómo llegar</button></div></div>
    <div class="split-2">
      <div>
        <div class="card card-pad mb16">
          <div class="card-head"><div><h3>Productos disponibles</h3><p>Stock actualizado para tu categoría PHH</p></div><div class="flex gap8">${badge('35 kg disponibles', 'green')}<button class="btn btn-ghost btn-sm">${icon('search', 'icon-sm')} Buscar</button></div></div>
          <div class="product-grid">${products.map(productCard).join('')}</div>
        </div>
        <div class="card card-pad"><div class="card-head"><div><h3>Stock por categoría</h3><p>Asignación vigente para diciembre</p></div>${badge('PHH', 'blue')}</div>
          <div class="form-row"><div><div class="flex between small mb8"><span>Granos</span><b>100%</b></div><div class="progress"><span style="width:100%"></span></div></div><div><div class="flex between small mb8"><span>Azúcar</span><b>78%</b></div><div class="progress"><span style="width:78%"></span></div></div><div><div class="flex between small mb8"><span>Aceite</span><b>46%</b></div><div class="progress amber"><span style="width:46%"></span></div></div><div><div class="flex between small mb8"><span>Legumbres</span><b>62%</b></div><div class="progress"><span style="width:62%"></span></div></div></div>
        </div>
      </div>
      <div class="card card-pad" style="position:sticky;top:96px">
        <div class="card-head"><div><h3>Tu pedido</h3><p>Ración Central · Suba</p></div>${badge(state.cart + ' productos', 'green')}</div>
        <div class="cart-item"><div class="cart-thumb">${icon('package')}</div><div style="flex:1"><strong>Arroz blanco 10 kg</strong><span>Cubierto por tu ración</span></div><b class="small">$0</b></div>
        <div class="cart-item"><div class="cart-thumb">${icon('package')}</div><div style="flex:1"><strong>Trigo integral 10 kg</strong><span>Cubierto por tu ración</span></div><b class="small">$0</b></div>
        <div class="cart-item"><div class="cart-thumb">${icon('package')}</div><div style="flex:1"><strong>Azúcar 5 kg</strong><span>Cubierto por tu ración</span></div><b class="small">$0</b></div>
        <div class="cart-item"><div class="cart-thumb" style="background:var(--amber-100);color:#92400e">${icon('leaf')}</div><div style="flex:1"><strong>Aceite de mostaza 1 L</strong><span>Producto adicional</span></div><b class="small">$8.000</b></div>
        <div class="mt16"><div class="summary-row"><span>Subtotal</span><b>$8.000</b></div><div class="summary-row"><span>Domicilio</span><b style="color:var(--green-700)">Gratis</b></div><div class="summary-row total"><span>Total</span><span>$8.000</span></div></div>
        <button class="btn btn-primary btn-block mt12" data-screen="carrito">Ir a pagar ${icon('arrow', 'icon-sm')}</button>
        ${note(icon('shield', 'icon-sm') + ' Pago seguro. Puedes pagar con PayTM o contra entrega.')}
      </div>
    </div>`;
}

function viewCarrito() {
  const item = (ic, name, sub, price, bg = '') => `<div class="cart-item"><div class="cart-thumb" ${bg}>${icon(ic)}</div><div style="flex:1"><strong>${name}</strong><span>${sub}</span></div><div class="qty"><button>-</button><b>1</b><button>+</button></div><b style="width:62px;text-align:right">${price}</b></div>`;
  const pay = (logo, name, sub, sel = false, bg = '') => `<div class="pay-option ${sel ? 'selected' : ''}"><div class="pay-logo" ${bg}>${logo}</div><div><strong>${name}</strong><span>${sub}</span></div><div class="radio-dot"></div></div>`;
  return `${pageHead('Paso 2 de 3', 'Confirma tu pedido', 'Revisa los productos, la dirección de entrega y el método de pago antes de confirmar.', `<button class="btn btn-ghost" data-screen="tienda">${icon('arrow', 'icon-sm')} Seguir comprando</button>`)}
    <div class="card card-pad mb16" style="padding:14px 20px"><div class="flex between wrap gap10"><div class="flex gap8">${badge('1 Carrito', 'green')}<span class="muted small">──</span>${badge('2 Pago', 'amber')}<span class="muted small">──</span>${badge('3 Confirmación', 'gray')}</div><span class="small muted">${icon('lock', 'icon-sm')} Conexión segura</span></div></div>
    <div class="split-2">
      <div>
        <div class="card card-pad mb16"><div class="card-head"><div><h3>Productos en tu pedido</h3><p>4 artículos · Ración Central · Suba</p></div><button class="btn btn-ghost btn-sm" data-screen="tienda">Editar</button></div>
          ${item('package', 'Arroz blanco 10 kg', 'Cubierto por tu ración · Categoría PHH', '$0')}
          ${item('package', 'Trigo integral 10 kg', 'Cubierto por tu ración · Categoría PHH', '$0')}
          ${item('package', 'Azúcar refinada 5 kg', 'Cubierto por tu ración · Categoría PHH', '$0')}
          ${item('leaf', 'Aceite de mostaza 1 L', 'Producto adicional · Precio subsidiado', '$8.000', 'style="background:var(--amber-100);color:#92400e"')}
        </div>
        <div class="card card-pad mb16"><div class="card-head"><div><h3>Dirección de entrega</h3><p>Entrega a domicilio en Bogotá D.C.</p></div><button class="btn btn-ghost btn-sm">${icon('edit', 'icon-sm')} Cambiar</button></div><div class="flex gap12"><div class="shop-thumb">${icon('pin')}</div><div class="addr"><strong>Breyner Stik Cuevas Silva</strong><span class="small muted">Cra. 91 #146-32, apto. 502 · Suba, Bogotá D.C.</span><span class="small muted">Tel. +57 310 555 0198 · Referencia: portería principal</span></div>${badge('Verificada', 'green')}</div></div>
        <div class="card card-pad"><div class="card-head"><div><h3>Método de pago</h3><p>Selecciona cómo quieres pagar tu pedido</p></div><span style="color:var(--green-700)">${icon('lock')}</span></div>
          ${pay('PayTM', 'PayTM', 'Pago inmediato con billetera digital', true, 'style="background:#e8f0ff;color:#175cd3"')}
          ${pay(icon('wallet', 'icon-sm'), 'Pago contra entrega (COD)', 'Paga en efectivo cuando recibas tu pedido', false, 'style="background:var(--green-100);color:var(--green-800)"')}
          ${pay(icon('card', 'icon-sm'), 'Tarjeta débito / crédito', 'Visa, Mastercard o RuPay', false, 'style="background:#f2f4f7;color:#344054"')}
        </div>
      </div>
      <div class="card card-pad" style="position:sticky;top:96px"><div class="card-head"><div><h3>Resumen del pedido</h3><p>Ración Central · Suba</p></div>${badge('PHH', 'blue')}</div>
        <div class="summary-row"><span>Arroz 10 kg</span><b>$0</b></div><div class="summary-row"><span>Trigo 10 kg</span><b>$0</b></div><div class="summary-row"><span>Azúcar 5 kg</span><b>$0</b></div><div class="summary-row"><span>Aceite 1 L</span><b>$8.000</b></div><div class="summary-row"><span>Domicilio</span><b style="color:var(--green-700)">Gratis</b></div><div class="summary-row"><span>Descuento PDS</span><b style="color:var(--green-700)">-$0</b></div><div class="summary-row total"><span>Total a pagar</span><span>$8.000</span></div>
        <button class="btn btn-primary btn-block mt12" id="confirmOrder">Confirmar pedido ${icon('check', 'icon-sm')}</button>
        ${note(icon('truck', 'icon-sm') + ' Entrega estimada: 12 de diciembre, 8:00 a.m. – 12:00 m.')}
        <div class="small muted mt12" style="text-align:center">Al confirmar aceptas la política de distribución del PDS.</div>
      </div>
    </div>`;
}

function viewSeguimiento() {
  return `${pageHead('Pedido #ER-2048', 'Tu pedido está en camino', 'El repartidor salió de Ración Central · Suba. Llega aproximadamente en 25 minutos.', `<button class="btn btn-ghost">${icon('download', 'icon-sm')} Comprobante</button><button class="btn btn-ghost" data-screen="quejas">${icon('alert', 'icon-sm')} Reportar problema</button>`)}
    <div class="card card-pad mb16"><div class="flex between wrap gap10"><div class="flex gap8">${badge('<span class="badge-dot"></span>En camino', 'amber')}${badge('Pago confirmado · PayTM', 'green')}</div><span class="small muted">Actualizado hace 2 minutos</span></div>
      <div class="timeline"><div class="tl-step done"><div class="tl-dot">${icon('check', 'icon-sm')}</div><strong>Pedido recibido</strong><span>10:12 a.m.</span></div><div class="tl-step done"><div class="tl-dot">${icon('check', 'icon-sm')}</div><strong>Preparando</strong><span>10:18 a.m.</span></div><div class="tl-step current"><div class="tl-dot">${icon('truck', 'icon-sm')}</div><strong>En camino</strong><span>10:32 a.m.</span></div><div class="tl-step"><div class="tl-dot">${icon('package', 'icon-sm')}</div><strong>Entregado</strong><span>Estimado 10:57 a.m.</span></div></div>
    </div>
    <div class="grid-2">
      <div class="card card-pad"><div class="card-head"><div><h3>Ruta de entrega</h3><p>Ración Central → Cra. 91 #146-32</p></div>${badge('2.4 km', 'green')}</div>
        <div class="map" style="height:320px"><div class="map-grid"></div><span class="map-label" style="left:10%;top:16%">Ración Central</span><span class="map-label" style="right:12%;bottom:18%">Tu casa</span><div style="position:absolute;left:22%;top:28%;width:56%;height:46%;border:3px dashed var(--green-600);border-radius:40% 30% 45% 35%;opacity:.55;transform:rotate(-8deg)"></div>${pin('24%', '34%', 'Origen', '', false)}${pin('67%', '56%', 'Carlos M.', 'amber', false, 'truck')}${pin('78%', '78%', 'Entrega', 'red', true, 'pin')}${mapTools}</div>
      </div>
      <div><div class="card card-pad mb16"><div class="card-head"><div><h3>Tu repartidor</h3><p>Asignado por Logística PDS</p></div>${badge('En línea', 'green')}</div><div class="flex gap12"><div class="avatar" style="width:48px;height:48px;font-size:15px">CM</div><div class="addr" style="flex:1"><strong>Carlos Mendoza</strong><span class="small muted">Placa PDS-204 · Motocicleta</span><span class="small muted">★ 4.9 · 1.248 entregas</span></div><button class="icon-btn">${icon('phone')}</button></div>${note(icon('clock', 'icon-sm') + ' Llegada estimada: <b>10:57 a.m.</b> · 25 min restantes')}</div>
        <div class="card card-pad"><div class="card-head"><div><h3>Detalle del pedido</h3><p>#ER-2048 · 12 dic 2026</p></div></div><div class="summary-row"><span>Arroz 10 kg</span><b>$0</b></div><div class="summary-row"><span>Trigo 10 kg</span><b>$0</b></div><div class="summary-row"><span>Azúcar 5 kg</span><b>$0</b></div><div class="summary-row"><span>Aceite 1 L</span><b>$8.000</b></div><div class="summary-row total"><span>Total</span><span>$8.000</span></div><div class="divider"></div><div class="flex between small"><span class="muted">Pago</span><b>PayTM · Aprobado</b></div><div class="flex between small mt8"><span class="muted">Entrega</span><b>Domicilio · Gratis</b></div></div>
      </div>
    </div>`;
}

function complaintCard(c) {
  return `<div class="complaint"><div class="complaint-top"><strong>${c.t}</strong>${badge(c.s, c.c)}</div><p>${c.d}</p><div class="complaint-meta"><span>${c.id}</span><span>${c.date}</span><span>${c.shop}</span></div></div>`;
}

function viewQuejas() {
  return `${pageHead('Atención al beneficiario', 'Foro de quejas', 'Reporta problemas de stock, entrega, cobros o trato del comerciante. Tu caso queda registrado y monitoreado.', badge('Tiempo de respuesta: 48 h', 'green'))}
    <div class="grid-3 mb16">${stat('alert', 'Abiertas', '2', 'Requieren revisión', 'red')}${stat('clock', 'En revisión', '1', 'Asignadas a moderador', 'amber')}${stat('check', 'Resueltas', '7', 'Últimos 30 días')}</div>
    <div class="split-2">
      <div class="card card-pad"><div class="card-head"><div><h3>Nueva queja</h3><p>Cuéntanos qué pasó con tu pedido o tu tienda</p></div>${badge('Confidencial', 'blue')}</div>
        <form id="complaintForm"><div class="form-row"><div class="field"><label>Categoría</label><select><option>Stock agotado</option><option>Demora en la entrega</option><option>Cobro incorrecto</option><option>Trato del comerciante</option><option>Otro</option></select></div><div class="field"><label>Tienda</label><select><option>Ración Central · Suba</option><option>Ración La Esperanza</option><option>Ración El Porvenir</option></select></div></div><div class="field"><label>Asunto</label><input class="input" id="complaintTitle" placeholder="Ej.: El arroz no estaba disponible" required></div><div class="field"><label>Descripción</label><textarea id="complaintText" placeholder="Describe lo ocurrido, la fecha y el número de pedido si aplica." required></textarea></div><div class="field"><label>Adjuntar evidencia (opcional)</label><div class="input-wrap" style="border-style:dashed;background:#fbfdfb">${icon('upload')}<input placeholder="Arrastra una imagen o PDF" readonly></div></div><button class="btn btn-primary" type="submit">${icon('msg', 'icon-sm')} Enviar queja</button></form>
      </div>
      <div class="card card-pad"><div class="card-head"><div><h3>Mis quejas</h3><p>Historial reciente</p></div><button class="btn btn-ghost btn-sm">Ver todas</button></div><div id="complaintList">${complaints.map(complaintCard).join('')}</div>${note(icon('shield', 'icon-sm') + ' Tus quejas son revisadas por la autoridad regional. Recibirás una notificación con la respuesta.')}</div>
    </div>`;
}

function viewComerciante() {
  return `${pageHead('Panel del comerciante', 'Ración Central · Suba', 'Resumen de pedidos, stock y publicidad de tu tienda.', `<div class="flex gap8"><span class="small strong">Tienda abierta</span><label class="switch"><input type="checkbox" checked><span class="slider"></span></label></div><button class="btn btn-ghost">${icon('eye', 'icon-sm')} Ver tienda</button><button class="btn btn-primary" data-screen="productos">${icon('plus', 'icon-sm')} Agregar producto</button>`)}
    <div class="stat-grid">${stat('truck', 'Pedidos hoy', '24', '<b>+18%</b> vs. ayer')}${stat('rupee', 'Ingresos hoy', '$128.400', '12 pedidos pagados', 'amber')}${stat('alert', 'Alertas de stock', '3', 'Aceite, lentejas y sal', 'red')}${stat('star', 'Calificación', '4.8', '126 reseñas verificadas', 'blue')}</div>
    <div class="grid-2">
      <div class="card card-pad"><div class="card-head"><div><h3>Pedidos recientes</h3><p>Actualizado en tiempo real</p></div><button class="btn btn-ghost btn-sm">${icon('filter', 'icon-sm')} Filtrar</button></div><div class="table-wrap"><table><thead><tr><th>Pedido</th><th>Beneficiario</th><th>Artículos</th><th>Total</th><th>Estado</th></tr></thead><tbody><tr><td class="strong">#ER-2048</td><td>Breyner C.</td><td>4</td><td>$8.000</td><td>${badge('En camino', 'amber')}</td></tr><tr><td class="strong">#ER-2047</td><td>María P.</td><td>3</td><td>$0</td><td>${badge('Entregado', 'green')}</td></tr><tr><td class="strong">#ER-2046</td><td>Rahul S.</td><td>5</td><td>$14.500</td><td>${badge('Entregado', 'green')}</td></tr><tr><td class="strong">#ER-2045</td><td>Ana G.</td><td>2</td><td>$6.500</td><td>${badge('Preparando', 'blue')}</td></tr><tr><td class="strong">#ER-2044</td><td>Luis M.</td><td>4</td><td>$8.000</td><td>${badge('Entregado', 'green')}</td></tr></tbody></table></div></div>
      <div class="card card-pad"><div class="card-head"><div><h3>Stock crítico</h3><p>Productos por debajo del mínimo</p></div>${badge('3 alertas', 'red')}</div><div class="mb12"><div class="flex between small mb8"><span>Aceite de mostaza 1 L</span><b>34 / 100</b></div><div class="progress amber"><span style="width:34%"></span></div></div><div class="mb12"><div class="flex between small mb8"><span>Lentejas 2 kg</span><b>22 / 80</b></div><div class="progress red"><span style="width:27%"></span></div></div><div class="mb12"><div class="flex between small mb8"><span>Sal yodada 1 kg</span><b>18 / 60</b></div><div class="progress red"><span style="width:30%"></span></div></div><div class="mb12"><div class="flex between small mb8"><span>Arroz 10 kg</span><b>240 / 300</b></div><div class="progress"><span style="width:80%"></span></div></div><div class="divider"></div><button class="btn btn-soft btn-block" data-screen="productos">Actualizar inventario ${icon('arrow', 'icon-sm')}</button></div>
    </div>
    <div class="card card-pad"><div class="flex between wrap gap12"><div class="flex gap12"><div class="stat-icon amber">${icon('trend')}</div><div><h3 style="margin:0 0 3px">Publicidad de la tienda</h3><p class="small muted" style="margin:0">Aparece primero en las búsquedas de beneficiarios de tu zona.</p></div></div><div class="flex gap12">${badge('Activa', 'green')}<label class="switch"><input type="checkbox" checked><span class="slider"></span></label></div></div><div class="grid-3 mt16"><div><div class="small muted">Impresiones</div><b>12.480</b></div><div><div class="small muted">Clics</div><b>1.842</b></div><div><div class="small muted">Presupuesto mensual</div><b>$45.000</b></div></div></div>`;
}

function viewProductos() {
  return `<div class="breadcrumb"><a href="#" data-screen="comerciante">Panel</a> / <b>Productos y stock</b></div>
    ${pageHead('Inventario', 'Productos y stock', 'Actualiza existencias, precios y publicidad de tu tienda.', `<button class="btn btn-primary" id="addProductBtn">${icon('plus', 'icon-sm')} Agregar producto</button>`)}
    <div class="split-2">
      <div><div class="card card-pad"><div class="card-head"><div><h3>Catálogo de productos</h3><p>6 productos activos · Ración Central</p></div><button class="btn btn-ghost btn-sm">${icon('filter', 'icon-sm')} Filtrar</button></div><div class="table-wrap"><table><thead><tr><th>Producto</th><th>Categoría</th><th>Stock</th><th>Precio</th><th>Estado</th><th></th></tr></thead><tbody>
        <tr><td><strong>Arroz blanco 10 kg</strong></td><td>Granos</td><td>240</td><td>$0</td><td>${badge('Disponible', 'green')}</td><td class="right"><button class="btn btn-ghost btn-sm">${icon('edit', 'icon-sm')}</button></td></tr>
        <tr><td><strong>Trigo integral 10 kg</strong></td><td>Granos</td><td>180</td><td>$0</td><td>${badge('Disponible', 'green')}</td><td class="right"><button class="btn btn-ghost btn-sm">${icon('edit', 'icon-sm')}</button></td></tr>
        <tr><td><strong>Azúcar refinada 5 kg</strong></td><td>Azúcar</td><td>96</td><td>$0</td><td>${badge('Disponible', 'green')}</td><td class="right"><button class="btn btn-ghost btn-sm">${icon('edit', 'icon-sm')}</button></td></tr>
        <tr><td><strong>Aceite de mostaza 1 L</strong></td><td>Aceites</td><td>34</td><td>$8.000</td><td>${badge('Stock bajo', 'amber')}</td><td class="right"><button class="btn btn-ghost btn-sm">${icon('edit', 'icon-sm')}</button></td></tr>
        <tr><td><strong>Lentejas 2 kg</strong></td><td>Legumbres</td><td>22</td><td>$6.500</td><td>${badge('Stock bajo', 'amber')}</td><td class="right"><button class="btn btn-ghost btn-sm">${icon('edit', 'icon-sm')}</button></td></tr>
        <tr><td><strong>Sal yodada 1 kg</strong></td><td>Otros</td><td>120</td><td>$2.000</td><td>${badge('Disponible', 'green')}</td><td class="right"><button class="btn btn-ghost btn-sm">${icon('edit', 'icon-sm')}</button></td></tr>
      </tbody></table></div></div>
      <div class="card card-pad mt16"><div class="card-head"><div><h3>Publicidad y visibilidad</h3><p>Campaña activa en tu zona</p></div>${badge('Activa', 'green')}</div><div class="flex between mb12"><span class="small">Presupuesto mensual</span><b>$45.000</b></div><div class="progress"><span style="width:68%"></span></div><div class="flex between small mt8"><span class="muted">Consumido</span><span>$30.600 (68%)</span></div><div class="divider"></div><div class="grid-3"><div><div class="small muted">Impresiones</div><b>12.480</b></div><div><div class="small muted">Clics</div><b>1.842</b></div><div><div class="small muted">Conversión</div><b>14.8%</b></div></div></div>
      </div>
      <div class="card card-pad"><div class="card-head"><div><h3>Nuevo producto</h3><p>Completa los datos para publicarlo</p></div>${badge('Borrador', 'gray')}</div><form id="productForm"><div class="field"><label>Nombre del producto</label><input class="input" id="newProduct" placeholder="Ej.: Harina de trigo 5 kg" required></div><div class="form-row"><div class="field"><label>Categoría</label><select><option>Granos</option><option>Azúcar</option><option>Aceites</option><option>Legumbres</option><option>Otros</option></select></div><div class="field"><label>Stock inicial</label><input class="input" type="number" value="50" min="0"></div></div><div class="form-row"><div class="field"><label>Precio (COP)</label><input class="input" type="number" value="5000" min="0"></div><div class="field"><label>Visible para</label><select><option>Todas las categorías</option><option>Solo PHH</option><option>Solo AAY</option></select></div></div><div class="field"><label>Descripción</label><textarea placeholder="Presentación, origen y condiciones de almacenamiento."></textarea></div><button class="btn btn-primary btn-block" type="submit">${icon('plus', 'icon-sm')} Publicar producto</button></form>${note(icon('alert', 'icon-sm') + ' Los productos deben cumplir las normas de calidad del PDS.', true)}</div>
    </div>`;
}

function viewAdmin() {
  return `${pageHead('Autoridad regional', 'Panel general', 'Monitorea beneficiarios, tiendas, stock y quejas del sistema e-Ration Shop.', `<button class="btn btn-ghost">${icon('filter', 'icon-sm')} Bogotá D.C.</button><button class="btn btn-primary">${icon('download', 'icon-sm')} Exportar reporte</button>`)}
    <div class="stat-grid">${stat('users', 'Beneficiarios', '12.480', '<b>+4.2%</b> este mes')}${stat('store', 'Tiendas activas', '86', '94% con stock', 'blue')}${stat('msg', 'Quejas abiertas', '34', '<b>12</b> sin asignar', 'red')}${stat('package', 'Cobertura de stock', '92%', 'Meta mensual 95%', 'amber')}</div>
    <div class="grid-2">
      <div class="card card-pad"><div class="card-head"><div><h3>Pedidos por día</h3><p>Últimos 7 días · Bogotá D.C.</p></div>${badge('+12.4%', 'green')}</div><div class="bars"><div class="bar"><b>1.2k</b><i style="height:42%"></i><span>Lun</span></div><div class="bar"><b>1.6k</b><i style="height:56%"></i><span>Mar</span></div><div class="bar"><b>1.4k</b><i style="height:49%"></i><span>Mié</span></div><div class="bar"><b>2.1k</b><i style="height:73%"></i><span>Jue</span></div><div class="bar amber"><b>2.8k</b><i style="height:96%"></i><span>Vie</span></div><div class="bar"><b>2.3k</b><i style="height:80%"></i><span>Sáb</span></div><div class="bar"><b>1.5k</b><i style="height:52%"></i><span>Dom</span></div></div></div>
      <div class="card card-pad"><div class="card-head"><div><h3>Distribución por categoría</h3><p>Tarjetas de ración activas</p></div></div><div class="donut-wrap"><div class="donut"><div class="donut-center"><div><b>12.4k</b><span>Tarjetas</span></div></div></div><div class="legend"><div><i style="background:var(--green-700)"></i>PHH · 42%</div><div><i style="background:var(--amber-500)"></i>AAY · 26%</div><div><i style="background:#7dd3a8"></i>BPL · 18%</div><div><i style="background:#d1d5db"></i>Otras · 14%</div></div></div></div>
    </div>
    <div class="card card-pad mb16"><div class="card-head"><div><h3>Monitoreo de tiendas</h3><p>Stock, quejas y estado operativo</p></div><button class="btn btn-ghost btn-sm">Ver todas ${icon('arrow', 'icon-sm')}</button></div><div class="table-wrap"><table><thead><tr><th>Tienda</th><th>Región</th><th>Stock</th><th>Quejas</th><th>Estado</th></tr></thead><tbody><tr><td><strong>Ración Central · Suba</strong></td><td>Suba</td><td><div class="flex gap8"><div class="progress" style="width:80px"><span style="width:92%"></span></div><span class="small">92%</span></div></td><td>2</td><td>${badge('Operativa', 'green')}</td></tr><tr><td><strong>Ración La Esperanza</strong></td><td>Usaquén</td><td><div class="flex gap8"><div class="progress amber" style="width:80px"><span style="width:64%"></span></div><span class="small">64%</span></div></td><td>5</td><td>${badge('Alerta', 'amber')}</td></tr><tr><td><strong>Ración El Porvenir</strong></td><td>Engativá</td><td><div class="flex gap8"><div class="progress red" style="width:80px"><span style="width:38%"></span></div><span class="small">38%</span></div></td><td>8</td><td>${badge('Crítica', 'red')}</td></tr><tr><td><strong>Ración San Rafael</strong></td><td>Chapinero</td><td><div class="flex gap8"><div class="progress" style="width:80px"><span style="width:88%"></span></div><span class="small">88%</span></div></td><td>1</td><td>${badge('Operativa', 'green')}</td></tr><tr><td><strong>Ración Nuevo Amanecer</strong></td><td>Bosa</td><td><div class="flex gap8"><div class="progress" style="width:80px"><span style="width:76%"></span></div><span class="small">76%</span></div></td><td>3</td><td>${badge('Operativa', 'green')}</td></tr></tbody></table></div></div>
    <div class="grid-2">
      <div class="card card-pad"><div class="card-head"><div><h3>Quejas por moderar</h3><p>Casos que requieren revisión</p></div>${badge('34 abiertas', 'red')}</div>${complaints.map(complaintCard).join('')}</div>
      <div class="card card-pad"><div class="card-head"><div><h3>Cobertura geográfica</h3><p>Tiendas activas por localidad</p></div></div>${mapBlock()}<div class="flex between small mt12"><span class="muted">86 tiendas · 12.480 beneficiarios</span><b style="color:var(--green-700)">92% cobertura</b></div></div>
    </div>`;
}

function render(screen = 'login') {
  state.screen = screen;
  if (screen === 'login' || !screenRole[screen]) {
    root.innerHTML = loginScreen();
    document.body.dataset.role = '';
    return;
  }
  const role = screenRole[screen];
  document.body.dataset.role = role;
  const views = { beneficiario: viewBeneficiario, tienda: viewTienda, carrito: viewCarrito, seguimiento: viewSeguimiento, quejas: viewQuejas, comerciante: viewComerciante, productos: viewProductos, admin: viewAdmin };
  root.innerHTML = shell(role, screen, views[screen]());
}

document.addEventListener('click', (e) => {
  const nav = e.target.closest('[data-screen]');
  if (nav) { e.preventDefault(); render(nav.dataset.screen); return; }
  const tab = e.target.closest('.role-tab');
  if (tab) {
    state.role = tab.dataset.role;
    document.querySelectorAll('.role-tab').forEach(t => t.classList.toggle('active', t === tab));
    return;
  }
  if (e.target.closest('#otpBtn')) { toast('Código OTP reenviado al número registrado.'); return; }
  if (e.target.closest('#loginBtn')) {
    const dest = state.role === 'comerciante' ? 'comerciante' : state.role === 'admin' ? 'admin' : 'beneficiario';
    toast(`Bienvenido, ${roles[state.role]}.`);
    render(dest);
    return;
  }
  if (e.target.closest('.add-cart')) {
    state.cart++;
    toast('Producto agregado a tu pedido.');
    const navBadge = document.querySelector('.nav-badge');
    if (navBadge) navBadge.textContent = state.cart;
    return;
  }
  if (e.target.closest('.pay-option')) {
    document.querySelectorAll('.pay-option').forEach(p => p.classList.remove('selected'));
    e.target.closest('.pay-option').classList.add('selected');
    return;
  }
  if (e.target.closest('#confirmOrder')) {
    toast('Pedido confirmado. Te llevamos al seguimiento.');
    render('seguimiento');
    return;
  }
  if (e.target.closest('#menuBtn')) { document.getElementById('sidebar')?.classList.toggle('open'); return; }
  if (e.target.closest('#addProductBtn')) { document.getElementById('newProduct')?.focus(); return; }
});

document.addEventListener('submit', (e) => {
  if (e.target.id === 'complaintForm') {
    e.preventDefault();
    const title = document.getElementById('complaintTitle').value.trim() || 'Nueva queja';
    const text = document.getElementById('complaintText').value.trim() || 'Sin descripción adicional.';
    complaints.unshift({ t: title, s: 'Abierta', c: 'red', d: text, id: '#Q-1052', date: 'Ahora', shop: 'Ración Central' });
    toast('Queja enviada. Recibirás respuesta en 48 horas.');
    render('quejas');
    return;
  }
  if (e.target.id === 'productForm') {
    e.preventDefault();
    const name = document.getElementById('newProduct').value.trim() || 'Producto nuevo';
    toast(`Producto "${name}" publicado en tu tienda.`);
    render('productos');
    return;
  }
});

const params = new URLSearchParams(location.search);
render(params.get('screen') || 'login');
