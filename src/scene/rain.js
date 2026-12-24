import * as THREE from 'three';

// İçinden geçilen kod yağmuru. Bütün sütunlar tek çizim çağrısı:
// her sütun ince bir şerit, harfleri parça gölgelendirici seçer.
const DEPTH = 34, ROWS = 64, CELL = 0.6;
const GRID = [12, 8]; // harf atlası (ASCII)
const LINE = 64; // satır başına en çok harf

// Konulara göre akan kod. Sütunlar yukarıdan aşağı okunur. Yalnızca ASCII kullan.
const CODE = {
  mix: [
    'app.MapPost("/orders", CreateOrder).RequireAuthorization();',
    'SELECT id, name FROM customers WHERE active = 1 ORDER BY name;',
    'await bus.publish("order.created", { id, total, createdAt });',
    'model.fit(x_train, y_train, epochs=20, validation_split=0.2)',
    'docker compose up -d --build && docker compose logs -f api',
    'const reply = await llm.chat({ messages, tools, stream: true });',
    'git commit -m "add retry with backoff" && git push origin main',
    'services.AddScoped<IInvoiceService, InvoiceService>();',
  ],
  erp: [
    'invoice.Lines.Sum(l => l.Quantity * l.UnitPrice * (1 + l.Tax));',
    'if (!user.HasRole(Role.Accounting)) return Results.Forbid();',
    'stock.Reserve(order.Items); order.Approve(currentUser.Id);',
    'public record Order(Guid Id, Guid CustomerId, OrderStatus Status);',
    'ledger.Post(new Entry(account, debit: total, credit: 0));',
    'audit.Write(user.Id, "order.updated", before, after);',
  ],
  dist: [
    'await bus.publish("order.created", { orderId, traceId });',
    'retry(3, backoff: Exponential(200ms)).CircuitBreaker(5, 30s);',
    'consumer.subscribe("payments").onMessage(handle).ack();',
    'outbox.Add(message); await db.SaveChangesAsync();',
    'GET /health 200 OK  gateway=up orders=up stock=degraded',
    'lock = await redis.set(key, token, nx=True, px=5000)',
  ],
  llm: [
    'reply = llm.chat(messages, tools=tools, temperature=0.2)',
    'chunks = splitter.split(document); index.add(embed(chunks))',
    'context = index.search(embed(question), k=5)',
    'logits = model(input_ids, attention_mask=mask).logits',
    'loss = criterion(model(image, text), labels); loss.backward()',
    'attn = softmax(q @ k.transpose(-2, -1) / sqrt(d)) @ v',
  ],
  sql: [
    'SELECT * FROM customers WHERE tax_no = @taxNo;',
    'SELECT c.name, o.total FROM orders o JOIN customers c ON c.id =',
    'CREATE INDEX ix_customers_tax_no ON customers (tax_no);',
    'UPDATE customers SET last_query = SYSUTCDATETIME() WHERE id = @id;',
    'WITH recent AS (SELECT TOP 50 * FROM queries ORDER BY id DESC)',
    'EXPLAIN ANALYZE SELECT count(*) FROM orders GROUP BY status;',
  ],
  mail: [
    'EHLO mail.example.edu  250-STARTTLS 250-AUTH PLAIN LOGIN',
    'v=spf1 mx ip4:203.0.113.10 -all',
    'v=DMARC1; p=quarantine; rua=mailto:postmaster@example.edu',
    'dkim=pass header.d=example.edu header.s=mail',
    'RCPT TO:<student@example.edu>  250 2.1.5 Ok',
    'X-Spam-Status: Yes, score=9.4 required=5.0  554 rejected',
  ],
  shop: [
    'Route::apiResource("products", ProductController::class);',
    'POST /api/orders 201 Created { "status": "pending" }',
    'Route::middleware("auth:api")->get("/orders", [Order, "index"]);',
    '$order->items()->createMany($cart->lines); $cart->clear();',
    'Product::where("stock", ">", 0)->orderBy("price")->paginate(20);',
    'GET /api/users/42 200 OK { "role": "customer" }',
  ],
  push: [
    'OneSignal.sendNotification({ headings, contents, userIds });',
    'messaging().onMessage(async (msg) => showNotification(msg));',
    'const token = await messaging().getToken(); register(token);',
    'on("order.shipped", (o) => notify(o.userId, "On its way"));',
    'if (state === "background") navigate("Order", { id: data.id });',
  ],
  api: [
    'app.MapGet("/customers/{id}", GetCustomer).RequireAuthorization();',
    '[Authorize(Roles = "Sales")] public async Task<IResult> Get()',
    'return await next(context); // validate, authorize, then pass',
    'services.AddScoped<ICustomerService, CustomerService>();',
    'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9',
    'if (!result.IsValid) return Results.ValidationProblem(errors);',
  ],
  web: [
    'const [items, setItems] = useState([]); useEffect(load, [id]);',
    '<FlatList data={orders} renderItem={({ item }) => <Row {...item} />}',
    'Widget build(BuildContext context) => Scaffold(body: OrderList());',
    'useEffect(() => socket.on("update", setOrder), [socket]);',
    '<Button onPress={() => submit(form)} disabled={!form.valid} />',
  ],
  ops: [
    'docker compose up -d --build && docker compose logs -f api',
    'FROM mcr.microsoft.com/dotnet/aspnet AS runtime WORKDIR /app',
    'sonar-scanner -Dsonar.qualitygate.wait=true  Quality Gate: OK',
    'Sentry.init({ dsn, tracesSampleRate: 0.2, environment: "prod" });',
    'systemctl status nginx  Active: active (running)',
    'git tag v2.4.0 && git push --tags',
  ],
};

export function createRain(count) {
  // Atlas: kırmızı kanal keskin harf, yeşil kanal parıltısı
  const all = Object.values(CODE).flat();
  const chars = [...new Set(all.join(''))].filter((c) => c !== ' ').slice(0, GRID[0] * GRID[1] - 1);
  const S = 64, W = GRID[0] * S, H = GRID[1] * S;
  const layer = (blur) => {
    const c = Object.assign(document.createElement('canvas'), { width: W, height: H });
    const x = c.getContext('2d', { willReadFrequently: true });
    x.font = '700 50px "Courier Prime", monospace';
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff';
    if (blur) x.filter = 'blur(6px)';
    chars.forEach((ch, i) => x.fillText(ch, ((i % GRID[0]) + 0.5) * S, (Math.floor(i / GRID[0]) + 0.54) * S));
    return x.getImageData(0, 0, W, H).data;
  };
  const sharp = layer(false), soft = layer(true), px = new Uint8Array(W * H * 4);
  for (let i = 0; i < px.length; i += 4) { px[i] = sharp[i + 3]; px[i + 1] = Math.min(255, soft[i + 3] * 1.7); px[i + 3] = 255; }
  const atlas = new THREE.DataTexture(px, W, H);
  atlas.generateMipmaps = true;
  atlas.minFilter = THREE.LinearMipmapLinearFilter;
  atlas.magFilter = THREE.LinearFilter;
  atlas.needsUpdate = true;

  const text = new Uint8Array(LINE * all.length).fill(255); // 255: boşluk
  all.forEach((l, j) => [...l].slice(0, LINE).forEach((c, i) => { const k = chars.indexOf(c); if (k >= 0) text[j * LINE + i] = k; }));
  const lines = new THREE.DataTexture(text, LINE, all.length, THREE.RedFormat);
  lines.needsUpdate = true;
  // Konu adı -> dokudaki ilk satır ve satır sayısı
  const topics = {};
  let at = 0;
  for (const [name, list] of Object.entries(CODE)) { topics[name] = new THREE.Vector2(at, list.length); at += list.length; }

  const geo = new THREE.InstancedBufferGeometry().copy(new THREE.PlaneGeometry(1, 1, 1, 56));
  const a = new Float32Array(count * 4), b = new Float32Array(count * 2);
  for (let i = 0; i < count; i++) {
    const side = Math.random() < 0.5 ? -1 : 1;
    a.set([side * (1.1 + Math.random() ** 1.25 * 21), ((i * 0.61803) % 1) * DEPTH, Math.random() * 60, 3.5 + Math.random() * 7], i * 4);
    b.set([Math.random(), Math.random()], i * 2);
  }
  geo.setAttribute('aCol', new THREE.InstancedBufferAttribute(a, 4));
  geo.setAttribute('aRnd', new THREE.InstancedBufferAttribute(b, 2));
  geo.instanceCount = count;

  const uniforms = {
    uAtlas: { value: atlas }, uLines: { value: lines }, uT: { value: 0 }, uTravel: { value: 0 },
    uGain: { value: 1 }, uLeft: { value: 1 }, uRes: { value: new THREE.Vector2(1, 1) }, uWarp: { value: 0 },
    uMouse: { value: new THREE.Vector2() }, uVel: { value: new THREE.Vector2() }, uPush: { value: 0 }, uAspect: { value: 1.6 },
    uFrom: { value: topics.mix.clone() }, uTo: { value: topics.mix.clone() }, uMix: { value: 1 },
    uBox: { value: new THREE.Vector4() }, uHead: { value: new THREE.Vector4() }, uBoxOn: { value: 0 },
  };
  const mat = new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3, uniforms, transparent: true, depthTest: false, depthWrite: false, premultipliedAlpha: true,
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor,
    vertexShader: `
      in vec4 aCol; in vec2 aRnd; uniform float uTravel, uPush, uAspect; uniform vec2 uMouse, uVel;
      out vec2 vCell; flat out vec4 vCol; flat out vec2 vRnd; out float vFade, vGlow;
      void main(){
        float z = -(${DEPTH}. - mod(aCol.y + uTravel, ${DEPTH}.));
        vCell = vec2(uv.x, (1.-uv.y)*${ROWS}.); vCol = aCol; vRnd = aRnd;
        vFade = smoothstep(-${DEPTH}., -${DEPTH * 0.55}, z) * smoothstep(-1.2, -5.5, z);
        mat4 vp = projectionMatrix * viewMatrix;
        vec3 mid = vec3(aCol.x, position.y*${ROWS * CELL}, z);
        vec4 c = vp * vec4(mid, 1.);
        gl_Position = vp * vec4(mid + vec3(position.x*${CELL * 0.86}, 0., 0.), 1.);
        // Perde: sütun imlecin iki yanına aralanır, hızlı harekette aynı yöne savrulur
        vec2 d = (c.xy/c.w - uMouse)*vec2(uAspect, 1.);
        float r2 = dot(d, d), near = exp(-r2/.026);
        float open = d.x/(abs(d.x)+.03)*near*.075;
        vec2 sweep = uVel*exp(-r2/.2)*(.6+.8*aRnd.y);
        gl_Position.xy += (vec2(open/uAspect, 0.) + sweep)*uPush*c.w;
        float r = sqrt(r2);
        vGlow = exp(-(r-.12)*(r-.12)/.022)*uPush;
      }`,
    fragmentShader: `
      precision highp float;
      in vec2 vCell; flat in vec4 vCol; flat in vec2 vRnd; in float vFade, vGlow; out vec4 o;
      uniform sampler2D uAtlas, uLines; uniform float uT, uGain, uLeft, uWarp, uMix, uBoxOn; uniform vec2 uRes, uFrom, uTo, uVel; uniform vec4 uBox, uHead;
      float within(vec4 b){ vec2 q = max(b.xy - gl_FragCoord.xy, gl_FragCoord.xy - b.zw); return 1. - smoothstep(-.02, .035, max(q.x, q.y)/uRes.y); }
      float hash(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
      int glyph(vec2 topic, float row){ return int(texelFetch(uLines, ivec2(int(row) % ${LINE}, int(topic.x + floor(vRnd.x*topic.y))), 0).r*255. + .5); }
      void main(){
        float row = floor(vCell.y), len = 26. + vRnd.y*22.;
        float d = mod(uT*vCol.w + vCol.z - row, len);           // damlanın başına uzaklık
        float trail = exp(-d*(.13 - uWarp*.07 - vGlow*.07));
        float sx = gl_FragCoord.x/uRes.x;
        float shade = mix(1., mix(.1, 1., smoothstep(.34, .74, sx)), uLeft);
        // Okunan metnin ve bölüm başlığının arkası karanlık kalır
        float inside = max(within(uBox), within(uHead))*uBoxOn;
        shade *= 1. - inside*.84;
        float lum = trail*vFade*(uGain*shade + vGlow*(.2 + .5*uGain)*(1. - inside*.6));
        if(lum < .012) discard;
        // Konu değişirken harfler tek tek yeni koda çözülür
        float h = hash(vec2(row*1.7 + vCol.z, vCol.x)), m = uMix*1.3 - h;
        int k = m > 0. ? glyph(uTo, row) : glyph(uFrom, row);
        float turn = uMix < 1. ? smoothstep(.3, 0., abs(m - .06)) : 0.;
        float flip = hash(vec2(row + vCol.z, floor(uT*(5. + turn*18.) + vRnd.y*9.)));
        float loose = .985 - turn*.8 - vGlow*min(length(uVel)*6., .5);
        if(flip > loose) k = int(flip*7919.) % ${chars.length};
        if(k > 250) discard;
        vec2 uv = vec2(vCell.x, fract(vCell.y)), grid = vec2(${GRID[0]}., ${GRID[1]}.);
        vec2 g = (vec2(k % ${GRID[0]}, k / ${GRID[0]}) + clamp(uv,.02,.98))/grid;
        vec2 cont = vCell/grid;
        vec2 t = textureGrad(uAtlas, g, dFdx(cont), dFdy(cont)).rg;
        float head = max(smoothstep(1.6, 0., d), turn*.55);
        vec3 c = mix(vec3(.42,.13,.03), vec3(.93,.44,.09), smoothstep(.05,.45,trail));
        c = mix(c, vec3(1.,.74,.24), smoothstep(.4,.85,trail));
        c = mix(c, vec3(1.,.95,.78), head);
        float ink = t.r + t.g*(.35 + head*.6);
        o = vec4(c*ink*lum, ink*lum*.6);
      }`,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  return { mesh, uniforms, topics };
}
