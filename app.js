const products = [
  {
    id: "jl-signature-bowl-lids",
    name: "JL Signature Bowl Lids",
    zhName: "JL自有餐盒盖",
    brand: "JL Select",
    category: "Packaging",
    ownBrand: true,
    regions: ["Birmingham", "Oxford", "Cambridge"],
    accent: "linear-gradient(135deg, #cfead6 0%, #8fd4a7 100%)",
    emoji: "🥡",
    description: "Food-safe PP lids designed for takeaway and prep kitchens. Strong seal, stack-friendly profile and clean presentation for fast-service restaurants.",
    story: "This is one of the platform’s own-brand lines. It is positioned as a value anchor: stable quality, reliable weekly route delivery and rebate-friendly pricing for repeat customers.",
    casePack: "1 case = 300 lids",
    palletPack: "1 pallet = 60 cases",
    storage: "Dry storage",
    shelfLife: "24 months",
    leadTime: "7-10 days on route stock / 28-35 days on container plan",
    moq: "1 case",
    priceCase: 18.8,
    pricePallet: 16.4,
    comparePrice: 19.9,
    targetHint: "Most price-match requests land between £17.20 and £18.00 per case.",
    origin: "Packed for JL in the UK supply chain",
    stock: "Ready",
    promotion: "Buy 10 cases, get 1 case free",
    tags: ["Own Brand", "High repeat", "Takeaway core", "Margin builder"],
    videoTitle: "How our packaging line improves repeat ordering"
  },
  {
    id: "dragon-chilli-oil",
    name: "Dragon House Chilli Oil",
    zhName: "龙府辣椒油",
    brand: "Dragon House",
    category: "Sauces",
    ownBrand: false,
    regions: ["Birmingham", "London", "Cambridge"],
    accent: "linear-gradient(135deg, #ffe0d6 0%, #ffb392 100%)",
    emoji: "🌶️",
    description: "Table-ready chilli oil for noodle bars and dumpling counters. Balanced heat, visible flakes and stable bottle consistency across trade batches.",
    story: "A strong traffic product in Asian casual dining. Customers often compare this line against local cash-and-carry pricing, so it is ideal for demonstrating the platform’s negotiation feature.",
    casePack: "1 case = 12 x 500ml bottles",
    palletPack: "1 pallet = 80 cases",
    storage: "Ambient",
    shelfLife: "18 months",
    leadTime: "3-5 days if local stock is open; 25-30 days on grouped import plan",
    moq: "2 cases",
    priceCase: 24.5,
    pricePallet: 21.9,
    comparePrice: 26.3,
    targetHint: "Customers usually submit a target around £23.00-£24.00 when buying 6+ cases.",
    origin: "Chengdu, China",
    stock: "Ready",
    promotion: "This week: extra 2% rebate for repeat buyers",
    tags: ["Fast-moving", "Menu booster", "Negotiation-friendly"],
    videoTitle: "Supplier story: bold flavour without unstable supply"
  },
  {
    id: "lotus-coconut-milk",
    name: "Lotus Coconut Milk",
    zhName: "莲花椰浆",
    brand: "Lotus Kitchen",
    category: "Dry Goods",
    ownBrand: false,
    regions: ["Birmingham", "Oxford", "London"],
    accent: "linear-gradient(135deg, #fff1dd 0%, #ffd6a6 100%)",
    emoji: "🥥",
    description: "Back-of-house staple for curries, desserts and sauces. Stable fat profile and easy case replenishment for restaurants with weekly prep cycles.",
    story: "This line is commonly used in grouped container planning. For customers who can wait for the next shipping cycle, the platform can surface lower projected landed pricing.",
    casePack: "1 case = 24 x 400ml cans",
    palletPack: "1 pallet = 72 cases",
    storage: "Ambient",
    shelfLife: "24 months",
    leadTime: "Weekly route or next inbound container slot",
    moq: "1 case",
    priceCase: 28.9,
    pricePallet: 26.2,
    comparePrice: 30.1,
    targetHint: "Target price usually becomes realistic below £27 when linked to pallet planning.",
    origin: "Thailand",
    stock: "Planned",
    promotion: "Container plan opens every 20 days",
    tags: ["Container plan", "Kitchen staple", "Bulk friendly"],
    videoTitle: "Grouped import flow: from preorder to route delivery"
  },
  {
    id: "jl-noodle-bases",
    name: "JL Noodle Broth Base",
    zhName: "JL自有高汤底料",
    brand: "JL Select",
    category: "Sauces",
    ownBrand: true,
    regions: ["Birmingham", "Oxford", "Cambridge", "London"],
    accent: "linear-gradient(135deg, #daf3d8 0%, #a9df97 100%)",
    emoji: "🍜",
    description: "Concentrated broth base for noodle shops and quick-service kitchens. Designed to reduce prep time while keeping flavour consistent across branches.",
    story: "This own-brand line is positioned as a trade conversion item. Customers can see that their savings and partner rebates increase when they switch more volume to JL Select.",
    casePack: "1 case = 20 pouches x 1kg",
    palletPack: "1 pallet = 48 cases",
    storage: "Ambient",
    shelfLife: "15 months",
    leadTime: "5-7 days route stock or 21-28 days for custom batch planning",
    moq: "1 case",
    priceCase: 41.2,
    pricePallet: 37.8,
    comparePrice: 44.6,
    targetHint: "For 3+ cases weekly, customers often request £39.50 per case and a route commitment.",
    origin: "Packed for JL",
    stock: "Ready",
    promotion: "Own-brand month: extra £60 rebate for monthly volume above £1,500",
    tags: ["Own Brand", "Menu standardisation", "High margin"],
    videoTitle: "Brand story: why we launched the JL kitchen basics line"
  },
  {
    id: "harbour-sparkling-lychee",
    name: "Harbour Sparkling Lychee",
    zhName: "港湾荔枝气泡饮",
    brand: "Harbour Drinks",
    category: "Beverages",
    ownBrand: false,
    regions: ["Birmingham", "Cambridge", "London"],
    accent: "linear-gradient(135deg, #fde6f4 0%, #fbc0e5 100%)",
    emoji: "🥤",
    description: "Modern trade beverage line suitable for front fridges, set menu upsells and café counters. Designed for visual shelf appeal and clean margin stacking.",
    story: "This line demonstrates how the platform can support supplier promotions and limited campaigns without overcomplicating the buyer-facing interface.",
    casePack: "1 case = 24 cans x 330ml",
    palletPack: "1 pallet = 100 cases",
    storage: "Ambient",
    shelfLife: "12 months",
    leadTime: "5-8 business days",
    moq: "2 cases",
    priceCase: 19.6,
    pricePallet: 17.4,
    comparePrice: 21.0,
    targetHint: "Competitive offers usually sit near £18.60 if combined with other beverage lines.",
    origin: "Guangdong, China",
    stock: "Limited",
    promotion: "Buy 5, get branded fridge wobblers and POS kit",
    tags: ["Impulse line", "Supplier promotion", "Cold shelf"],
    videoTitle: "Campaign preview: beverage launch pack for takeaway stores"
  },
  {
    id: "northfield-jasmine-rice",
    name: "Northfield Jasmine Rice",
    zhName: "北野香米",
    brand: "Northfield",
    category: "Dry Goods",
    ownBrand: false,
    regions: ["Birmingham", "Oxford", "Cambridge", "London"],
    accent: "linear-gradient(135deg, #f7f2d6 0%, #eadf9a 100%)",
    emoji: "🍚",
    description: "Trade-size jasmine rice for restaurants, buffet operations and caterers. Suitable for both weekly route delivery and grouped container orders.",
    story: "A good example for showing unit logic: customers can buy by case, but pallet economics are clearly surfaced for bigger kitchens.",
    casePack: "1 case = 4 bags x 10kg",
    palletPack: "1 pallet = 40 cases",
    storage: "Dry storage",
    shelfLife: "18 months",
    leadTime: "7 days UK stock / 30-40 days on import plan",
    moq: "1 case",
    priceCase: 35.5,
    pricePallet: 32.4,
    comparePrice: 37.8,
    targetHint: "Below £34 per case usually requires pallet alignment or mixed dry-goods planning.",
    origin: "Thailand",
    stock: "Ready",
    promotion: "Pallet saver: free delivery slot booking priority",
    tags: ["Bulk essential", "Pallet value", "Weekly route"],
    videoTitle: "Why grouped dry-goods planning beats one-off sourcing"
  },
  {
    id: "arctic-gyoza",
    name: "Arctic Chicken Gyoza",
    zhName: "北域鸡肉锅贴",
    brand: "Arctic Foods",
    category: "Frozen",
    ownBrand: false,
    regions: ["Birmingham", "Oxford"],
    accent: "linear-gradient(135deg, #dff2ff 0%, #acd6ff 100%)",
    emoji: "🥟",
    description: "Frozen trade line for quick-service and ready-to-steam menus. Supports bundle promotions with sauces and takeaway packaging.",
    story: "This product is useful for demonstrating region-specific access, because frozen route coverage is intentionally narrower in the early rollout.",
    casePack: "1 case = 10 bags x 1kg",
    palletPack: "1 pallet = 54 cases",
    storage: "Frozen -18°C",
    shelfLife: "12 months",
    leadTime: "2 fixed frozen routes per week",
    moq: "2 cases",
    priceCase: 31.8,
    pricePallet: 28.9,
    comparePrice: 33.4,
    targetHint: "£30.00 per case becomes possible when paired with frozen route commitment.",
    origin: "Shandong, China",
    stock: "Ready",
    promotion: "Bundle with JL noodle base for menu launch pack",
    tags: ["Frozen route", "Regional access", "Bundle ready"],
    videoTitle: "Route story: frozen delivery windows by region"
  },
  {
    id: "jl-sauce-cups",
    name: "JL Sauce Cups 2oz",
    zhName: "JL自有酱料杯2oz",
    brand: "JL Select",
    category: "Packaging",
    ownBrand: true,
    regions: ["Birmingham", "Oxford", "Cambridge", "London"],
    accent: "linear-gradient(135deg, #ebe7ff 0%, #c4beff 100%)",
    emoji: "🫙",
    description: "Portion cups for sauces, sides and delivery bundles. Clean stack profile, stable sealing and compatible with lids in the JL packaging range.",
    story: "A classic own-brand conversion product. The UI uses it to show price-match, own-brand rebate and reorder flow in one place.",
    casePack: "1 case = 2500 cups",
    palletPack: "1 pallet = 48 cases",
    storage: "Dry storage",
    shelfLife: "24 months",
    leadTime: "3-5 days on route stock",
    moq: "1 case",
    priceCase: 22.4,
    pricePallet: 19.8,
    comparePrice: 24.0,
    targetHint: "Realistic negotiated range for repeat buyers is £21.00-£22.00.",
    origin: "Packed for JL",
    stock: "Ready",
    promotion: "Own-brand packaging combo saves up to 8.5% monthly",
    tags: ["Own Brand", "Frequent reorder", "Combo savings"],
    videoTitle: "How customers use JL packaging to improve margin"
  }
];

const state = {
  lang: "en",
  loggedIn: false,
  region: "Birmingham",
  tab: "home",
  selectedCategory: "All",
  query: "",
  selectedProductId: products[0].id,
  selectedUnit: "case",
  selectedQty: 1,
  showOrders: false,
  cart: [
    { productId: "jl-signature-bowl-lids", unit: "case", quantity: 2 },
    { productId: "dragon-chilli-oil", unit: "case", quantity: 1 }
  ],
  requests: [
    {
      id: "NEG-021",
      productId: "dragon-chilli-oil",
      unit: "case",
      quantity: 6,
      targetPrice: 23.8,
      source: "Local cash & carry quote in Birmingham",
      note: "Can commit every two weeks if delivery is bundled with sauces and drinks.",
      status: "Reviewing",
      submittedAt: "Today · 10:40"
    },
    {
      id: "NEG-020",
      productId: "jl-sauce-cups",
      unit: "case",
      quantity: 12,
      targetPrice: 21.2,
      source: "Existing supplier renewal pricing",
      note: "Looking for a combined rate with bowl lids.",
      status: "Matched",
      submittedAt: "Yesterday · 15:10"
    }
  ],
  orders: [
    {
      id: "ORD-24031",
      title: "Weekly Birmingham Route",
      status: "Processing",
      eta: "Tue 23 Apr",
      deliveryWindow: "09:00-12:00",
      items: [
        { productId: "jl-signature-bowl-lids", unit: "case", quantity: 8, lockedPrice: 18.8 },
        { productId: "dragon-chilli-oil", unit: "case", quantity: 4, lockedPrice: 24.1 }
      ],
      total: 247.2,
      notes: "Customer requested mixed packaging and sauce top-up on the same van route."
    },
    {
      id: "ORD-23984",
      title: "Oxford Container Plan",
      status: "Route planned",
      eta: "Thu 30 May",
      deliveryWindow: "Container ETA + final van confirmation",
      items: [
        { productId: "lotus-coconut-milk", unit: "case", quantity: 10, lockedPrice: 27.2 },
        { productId: "northfield-jasmine-rice", unit: "case", quantity: 6, lockedPrice: 34.4 }
      ],
      total: 477.6,
      notes: "Grouped import pricing confirmed after container threshold was met."
    },
    {
      id: "ORD-23812",
      title: "Own-brand Conversion Pack",
      status: "Delivered",
      eta: "Delivered 09 Apr",
      deliveryWindow: "Completed",
      items: [
        { productId: "jl-noodle-bases", unit: "case", quantity: 3, lockedPrice: 39.8 },
        { productId: "jl-sauce-cups", unit: "case", quantity: 5, lockedPrice: 21.6 }
      ],
      total: 227.4,
      notes: "Customer earned £18.40 own-brand rebate and added one new referral."
    }
  ],
  requestForm: {
    productId: products[0].id,
    unit: "case",
    quantity: 3,
    targetPrice: 0,
    source: "",
    note: ""
  },
  requestMessage: ""
};

const copy = {
  en: {
    switchLang: "中文",
    home: "Home",
    catalog: "Catalog",
    negotiate: "Negotiate",
    offers: "Offers",
    account: "Account",
    orderCenter: "Order centre",
    cart: "Cart",
    featured: "Featured products",
    viewAll: "View all",
    ownBrand: "Own Brand",
    searchPlaceholder: "Search products, brands, categories or pack sizes",
    regionClosed: "Not open in region",
    addToCart: "Add to cart",
    openDetail: "Open detail",
    priceMatch: "Price match",
    selectedPrice: "Selected price",
    compare: "Market compare",
    directOrder: "Direct order",
    quantity: "Quantity",
    targetPrice: "Your target price",
    source: "Reference source",
    note: "Notes",
    submit: "Send request",
    activeRequests: "Active negotiation requests",
    routeOpen: "Open service region",
    nextRoute: "Next Birmingham route",
    savings: "Estimated monthly savings",
    stories: "Brand stories & promo media",
    allProducts: "All trade products",
    buyCase: "Case",
    buyPallet: "Pallet",
    detailSpecs: "Trade specs",
    priceLadder: "Pricing ladder",
    storyLabel: "Story",
    minOrder: "Minimum order",
    storage: "Storage",
    shelfLife: "Shelf life",
    origin: "Origin",
    estimatedLead: "Estimated lead time",
    availableIn: "Available in",
    orderValue: "Order value",
    status: "Status",
    checkout: "Create demo order",
    emptyCart: "Your cart is empty. Add products from the catalog or detail screen.",
    deliveryWindow: "Delivery window",
    reorder: "Reorder",
    spend: "Monthly spend",
    rebate: "Own-brand rebate",
    referrals: "Referral commission",
    customerLevel: "Partner tier",
    yourRegion: "Your route region",
    rewardCode: "Referral code",
    accountSummary: "This is where the customer sees spend, savings, referral value and what to buy next.",
    monthlyTrend: "6-month spend and savings trend",
    unlock: "Unlock AI buyer assistant",
    profile: "Customer profile",
    homeTitle: "Wholesale made clear, simple and negotiation-ready.",
    homeSub: "A B2B customer frontend for JL: view promotions, order by case or pallet, request price match, track delivery windows and understand savings.",
    negotiationIntro: "Customers can keep your listed price, or submit a target price with source and reason. That lets your team collect real market feedback while keeping the frontend simple.",
    offerBoard: "Offer board",
    campaign: "Campaign",
    buyMoreSaveMore: "Buy more, save more",
    promoMedia: "Promotion wall",
    regionMap: "Regional rollout",
    loginHint: "Demo login only. The backend can be connected later.",
    email: "Email",
    password: "Password",
    invite: "Referral / invite code",
    start: "Enter platform",
    newApplicant: "New customer application",
    useDemo: "Use demo account",
    landingStrip: "Built for restaurants, takeaways, cafés and independent buyers.",
    routePlanner: "Grouped import & route logic",
    routeText: "The demo also surfaces long-lead container planning. Customers can see when grouped pricing becomes possible and when delivery is expected.",
    requestReceived: "Your request has been added below. Your team can now follow up manually or connect it to email / CRM later."
  },
  zh: {
    switchLang: "EN",
    home: "首页",
    catalog: "类别",
    negotiate: "议价",
    offers: "促销",
    account: "我的",
    orderCenter: "订单中心",
    cart: "购物车",
    featured: "重点产品",
    viewAll: "查看全部",
    ownBrand: "自有品牌",
    searchPlaceholder: "搜索产品、品牌、分类或包装规格",
    regionClosed: "当前区域未开放",
    addToCart: "加入购物车",
    openDetail: "查看详情",
    priceMatch: "比价/议价",
    selectedPrice: "已选价格",
    compare: "市场对比",
    directOrder: "购买单位",
    quantity: "数量",
    targetPrice: "目标价格",
    source: "价格来源",
    note: "备注",
    submit: "提交请求",
    activeRequests: "议价请求",
    routeOpen: "当前开放区域",
    nextRoute: "下一趟伯明翰线路",
    savings: "预计月度节省",
    stories: "品牌故事与推广内容",
    allProducts: "全部产品",
    buyCase: "按箱",
    buyPallet: "按托盘",
    detailSpecs: "贸易规格",
    priceLadder: "价格梯度",
    storyLabel: "故事",
    minOrder: "最低起订",
    storage: "储存方式",
    shelfLife: "保质期",
    origin: "产地",
    estimatedLead: "预计周期",
    availableIn: "可售区域",
    orderValue: "订单金额",
    status: "状态",
    checkout: "生成演示订单",
    emptyCart: "购物车为空，请先添加商品。",
    deliveryWindow: "配送时间",
    reorder: "再次下单",
    spend: "本月采购额",
    rebate: "自有品牌返点",
    referrals: "推荐佣金",
    customerLevel: "客户等级",
    yourRegion: "当前线路区域",
    rewardCode: "推荐码",
    accountSummary: "这里展示客户采购额、节省金额、推荐收益，以及更适合买什么。",
    monthlyTrend: "近6个月采购与节省趋势",
    unlock: "开通 AI 采购助手",
    profile: "客户资料",
    homeTitle: "把批发、促销、议价和下单展示得清楚又高级。",
    homeSub: "这是 JL 的 2B 客户前端：能看促销、按箱或托盘下单、提交目标价、跟踪配送时间，也能看到节省与返点。",
    negotiationIntro: "客户可以直接按展示价下单，也可以填写目标价、来源和原因提交议价。这样前端保持简单，但你后台能收集真实市场信息。",
    offerBoard: "促销专区",
    campaign: "活动",
    buyMoreSaveMore: "买得越多越省",
    promoMedia: "活动展示墙",
    regionMap: "区域开放计划",
    loginHint: "当前为前端演示版本，后续可接数据库和后端。",
    email: "邮箱",
    password: "密码",
    invite: "邀请码 / 推荐码",
    start: "进入平台",
    newApplicant: "新客户申请入口",
    useDemo: "使用演示账号",
    landingStrip: "适合餐馆、外卖店、咖啡店和独立买手。",
    routePlanner: "拼柜与线路逻辑",
    routeText: "演示里也展示了长周期的拼柜模式，让客户能知道什么时候能成柜、什么时候能送货。",
    requestReceived: "你的议价请求已加入下方列表。后续可接邮件、CRM 或人工回访流程。"
  }
};

const categories = ["All", "Own Brand", "Sauces", "Dry Goods", "Beverages", "Frozen", "Packaging"];
const regions = ["Birmingham", "Oxford", "Cambridge", "London"];
const tabs = [
  { key: "home", en: "Home", zh: "首页", icon: "⌂" },
  { key: "catalog", en: "Catalog", zh: "类别", icon: "▣" },
  { key: "negotiate", en: "Negotiate", zh: "议价", icon: "¤" },
  { key: "offers", en: "Offers", zh: "促销", icon: "✦" },
  { key: "account", en: "Account", zh: "我的", icon: "◐" }
];

const monthlySpend = [820, 910, 760, 1180, 1320, 1490];
const monthlySavings = [42, 55, 48, 78, 96, 121];

function t() {
  return state.lang === "en" ? copy.en : copy.zh;
}

function currentTabLabel() {
  const tab = tabs.find((item) => item.key === state.tab);
  return state.lang === "en" ? tab.en : tab.zh;
}

function currency(value) {
  return new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" }).format(value);
}

function getProduct(id) {
  return products.find((product) => product.id === id) || products[0];
}

function unitPrice(product, unit) {
  return unit === "case" ? product.priceCase : product.pricePallet;
}

function setLang() {
  state.lang = state.lang === "en" ? "zh" : "en";
  render();
}

function setRegion(region) {
  state.region = region;
  render();
}

function setTab(tab) {
  state.tab = tab;
  render();
}

function setCategory(category) {
  state.selectedCategory = category;
  state.tab = "catalog";
  render();
}

function setLoggedIn(value) {
  state.loggedIn = value;
  render();
}

function updateQuery(value) {
  state.query = value;
  render();
}

function openProduct(id) {
  state.selectedProductId = id;
  state.selectedQty = 1;
  state.selectedUnit = "case";
  render();
}

function setSelectedUnit(unit) {
  state.selectedUnit = unit;
  render();
}

function updateSelectedQty(delta) {
  state.selectedQty = Math.max(1, state.selectedQty + delta);
  render();
}

function addToCart(productId, unit = "case", quantity = 1) {
  const existing = state.cart.find((line) => line.productId === productId && line.unit === unit);
  if (existing) {
    existing.quantity += quantity;
  } else {
    state.cart.push({ productId, unit, quantity });
  }
  state.showOrders = true;
  render();
}

function updateCart(productId, unit, delta) {
  state.cart = state.cart
    .map((line) => line.productId === productId && line.unit === unit ? { ...line, quantity: Math.max(0, line.quantity + delta) } : line)
    .filter((line) => line.quantity > 0);
  render();
}

function toggleOrders(value) {
  state.showOrders = value;
  render();
}

function updateRequestField(field, value) {
  state.requestForm[field] = field === "quantity" || field === "targetPrice" ? Number(value) : value;
}

function submitNegotiation() {
  if (!state.requestForm.targetPrice || !state.requestForm.source.trim()) {
    state.requestMessage = state.lang === "en" ? "Please fill target price and source." : "请填写目标价格和价格来源。";
    render();
    return;
  }
  state.requests.unshift({
    id: `NEG-${String(state.requests.length + 22).padStart(3, "0")}`,
    productId: state.requestForm.productId,
    unit: state.requestForm.unit,
    quantity: state.requestForm.quantity,
    targetPrice: state.requestForm.targetPrice,
    source: state.requestForm.source,
    note: state.requestForm.note,
    status: "New",
    submittedAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  });
  state.requestMessage = t().requestReceived;
  state.requestForm = { productId: state.requestForm.productId, unit: state.requestForm.unit, quantity: 3, targetPrice: 0, source: "", note: "" };
  state.tab = "negotiate";
  render();
}

function createDemoOrder() {
  const lines = cartSummary().lines;
  if (!lines.length) return;
  state.orders.unshift({
    id: `ORD-${24032 + state.orders.length}`,
    title: `${state.region} Route Checkout`,
    status: "Pending",
    eta: state.region === "Birmingham" ? "Tue 30 Apr" : "Fri 03 May",
    deliveryWindow: state.region === "Birmingham" ? "10:00-13:00" : "By regional approval",
    items: lines.map((line) => ({ productId: line.product.id, unit: line.unit, quantity: line.quantity, lockedPrice: line.price })),
    total: lines.reduce((sum, line) => sum + line.subtotal, 0),
    notes: state.region === "Birmingham" ? "Demo order created from the cart. Ready for backend approval, payment and delivery scheduling." : "Demo order created. Regional route confirmation and delivery scheduling can be connected later."
  });
  state.cart = [];
  render();
}

function reorder(index) {
  const order = state.orders[index];
  state.cart = order.items.map((item) => ({ productId: item.productId, unit: item.unit, quantity: item.quantity }));
  state.showOrders = true;
  render();
}

function cartSummary() {
  const lines = state.cart.map((line) => {
    const product = getProduct(line.productId);
    const price = unitPrice(product, line.unit);
    return { ...line, product, price, subtotal: price * line.quantity };
  });
  return { lines, total: lines.reduce((sum, line) => sum + line.subtotal, 0) };
}

function filteredProducts() {
  const search = state.query.trim().toLowerCase();
  return products.filter((product) => {
    const categoryMatch = state.selectedCategory === "All" || product.category === state.selectedCategory;
    const textMatch = !search || [product.name, product.zhName, product.brand, product.category, ...product.tags].join(" ").toLowerCase().includes(search);
    return categoryMatch && textMatch;
  });
}

function icon(text) {
  return `<span class="glyph">${text}</span>`;
}

function badge(text) {
  return `<span class="demo-badge">${text}</span>`;
}

function productArt(product) {
  return `<div class="product-art" style="background:${product.accent}"><div class="product-art__grain"></div><div class="product-art__emoji">${product.emoji}</div></div>`;
}

function homeView() {
  const featured = products.filter((product) => product.regions.includes(state.region)).slice(0, 4);
  const i18n = t();
  return `
    <div class="page-stack">
      <section class="hero-card">
        <div class="hero-card__topline">
          ${badge(state.lang === "en" ? "Welcome back" : "欢迎回来")}
          <button class="ghost-button" onclick="toggleOrders(true)">${icon("🧾")}${i18n.orderCenter}</button>
        </div>
        <h1>${i18n.homeTitle}</h1>
        <p>${i18n.homeSub}</p>
        <div class="hero-grid">
          <div class="mini-metric"><span>${i18n.routeOpen}</span><strong>${state.region}</strong></div>
          <div class="mini-metric"><span>${i18n.nextRoute}</span><strong>Tue / Thu fixed route</strong></div>
          <div class="mini-metric"><span>${i18n.savings}</span><strong>${currency(286)}</strong></div>
        </div>
      </section>

      <section class="search-card">
        <div class="search-input">${icon("⌕")}<input value="${state.query}" placeholder="${i18n.searchPlaceholder}" oninput="updateQuery(this.value)" /></div>
        <div class="chip-row wrap">
          ${regions.map((region) => `<button class="chip ${region === state.region ? "chip--active" : ""}" onclick="setRegion('${region}')">${region}</button>`).join("")}
        </div>
      </section>

      <section class="section-block">
        <div class="section-header"><h2>${state.lang === "en" ? "Categories" : "分类"}</h2><button class="link-button" onclick="setTab('catalog')">${i18n.viewAll}</button></div>
        <div class="category-grid">
          ${categories.slice(1).map((category) => `<button class="category-tile" onclick="setCategory('${category}')"><div class="category-tile__icon">${category === "Packaging" ? "🥡" : category === "Sauces" ? "🌶️" : category === "Beverages" ? "🥤" : category === "Frozen" ? "🧊" : category === "Own Brand" ? "✦" : "🍚"}</div><span>${category}</span></button>`).join("")}
        </div>
      </section>

      <section class="section-block">
        <div class="section-header"><h2>${i18n.featured}</h2><button class="link-button" onclick="setTab('catalog')">${i18n.viewAll}</button></div>
        <div class="product-grid">
          ${featured.map((product) => {
            const available = product.regions.includes(state.region);
            return `<article class="product-card">${productArt(product)}<div class="product-card__content"><div class="product-card__topline"><span class="brand-pill">${product.brand}</span>${product.ownBrand ? badge(i18n.ownBrand) : ""}</div><h3>${product.name}</h3><p>${product.casePack}</p><div class="price-row"><strong>${currency(product.priceCase)}</strong><span>${i18n.buyCase}</span></div><div class="product-actions"><button class="secondary-button" onclick="openProduct('${product.id}'); setTab('catalog')">${i18n.openDetail}</button><button class="primary-button" ${available ? "" : "disabled"} onclick="addToCart('${product.id}','case',1)">${available ? i18n.addToCart : i18n.regionClosed}</button></div></div></article>`;
          }).join("")}
        </div>
      </section>

      <section class="section-block">
        <div class="section-header"><h2>${i18n.stories}</h2><button class="link-button" onclick="setTab('offers')">${i18n.viewAll}</button></div>
        <div class="story-grid">
          <div class="story-card story-card--green"><span class="story-kicker">${i18n.storyLabel}</span><h3>JL Select Packaging Story</h3><p>Show customers why switching to own-brand packaging improves margin, rebate and route priority.</p><span class="video-slot">▶ Product / promo video slot</span></div>
          <div class="story-card story-card--gold"><span class="story-kicker">Supplier story</span><h3>Seasonal supplier launch</h3><p>Leave a clean visual slot for supplier story, short launch video and limited campaign copy.</p><span class="video-slot">▶ Supplier promotion slot</span></div>
        </div>
      </section>

      <section class="section-block split-callout">
        <div><span class="story-kicker">${i18n.routePlanner}</span><h3>20-day grouped import logic</h3><p>${i18n.routeText}</p></div>
        <div class="route-panel"><div><span>04 Apr</span><strong>Preorder opens</strong></div><div><span>15 Apr</span><strong>Container threshold check</strong></div><div><span>30 May</span><strong>Estimated delivery to buyers</strong></div></div>
      </section>
    </div>`;
}

function catalogView() {
  const i18n = t();
  const selected = getProduct(state.selectedProductId);
  return `
    <div class="page-stack">
      <section class="section-block compact-block">
        <div class="section-header compact-header"><h2>${i18n.allProducts}</h2>${badge(`${filteredProducts().length} items`)}</div>
        <div class="catalog-layout">
          <aside class="catalog-sidebar">
            ${categories.map((category) => `<button class="sidebar-pill ${category === state.selectedCategory ? "sidebar-pill--active" : ""}" onclick="setCategory('${category}')">${category}</button>`).join("")}
          </aside>
          <div class="catalog-main">
            <div class="search-input search-input--embedded">${icon("⌕")}<input value="${state.query}" placeholder="${i18n.searchPlaceholder}" oninput="updateQuery(this.value)" /></div>
            <div class="catalog-list">
              ${filteredProducts().map((product) => {
                const available = product.regions.includes(state.region);
                return `<article class="catalog-card"><button class="catalog-card__media" onclick="openProduct('${product.id}')">${productArt(product)}</button><div class="catalog-card__body"><div class="catalog-card__header"><div><h3>${product.name}</h3><p>${product.brand} · ${product.casePack}</p></div>${product.ownBrand ? '<span class="corner-badge">JL</span>' : ''}</div><div class="detail-tags">${product.tags.slice(0,3).map((tag) => `<span>${tag}</span>`).join("")}</div><div class="catalog-metadata"><div><span>${i18n.selectedPrice}</span><strong>${currency(product.priceCase)}</strong></div><div><span>${i18n.compare}</span><strong>${currency(product.comparePrice)}</strong></div><div><span>Route</span><strong>${available ? state.region : i18n.regionClosed}</strong></div><div><span>Stock</span><strong>${product.stock}</strong></div></div><div class="product-actions"><button class="secondary-button" onclick="state.requestForm.productId='${product.id}'; state.requestForm.targetPrice=${Number((product.priceCase*0.95).toFixed(2))}; setTab('negotiate')">${i18n.priceMatch}</button><button class="primary-button" ${available ? '' : 'disabled'} onclick="addToCart('${product.id}','case',1)">${available ? i18n.addToCart : i18n.regionClosed}</button></div></div></article>`;
              }).join("")}
            </div>
          </div>
        </div>
      </section>

      <section class="detail-sheet">
        <div class="detail-sheet__hero">${productArt(selected)}<div class="detail-sheet__hero-copy"><div class="section-header compact-header"><div><span class="story-kicker">${selected.brand}</span><h2>${selected.name}</h2></div>${selected.ownBrand ? badge(i18n.ownBrand) : ''}</div><p>${selected.description}</p><div class="chip-row wrap tight"><span class="info-chip">${selected.casePack}</span><span class="info-chip">${selected.palletPack}</span><span class="info-chip">${selected.stock}</span></div></div></div>
        <div class="unit-switcher"><button class="unit-switcher__button ${state.selectedUnit === 'case' ? 'unit-switcher__button--active' : ''}" onclick="setSelectedUnit('case')">${i18n.buyCase}</button><button class="unit-switcher__button ${state.selectedUnit === 'pallet' ? 'unit-switcher__button--active' : ''}" onclick="setSelectedUnit('pallet')">${i18n.buyPallet}</button></div>
        <div class="price-strip"><div><span>${i18n.selectedPrice}</span><strong>${currency(unitPrice(selected, state.selectedUnit))}</strong></div><div class="stepper"><button onclick="updateSelectedQty(-1)">−</button><span>${state.selectedQty}</span><button onclick="updateSelectedQty(1)">＋</button></div></div>
        <div class="detail-section-grid"><div class="detail-card"><span class="story-kicker">${i18n.detailSpecs}</span><div class="spec-list"><div><span>${i18n.minOrder}</span><strong>${selected.moq}</strong></div><div><span>${i18n.storage}</span><strong>${selected.storage}</strong></div><div><span>${i18n.shelfLife}</span><strong>${selected.shelfLife}</strong></div><div><span>${i18n.origin}</span><strong>${selected.origin}</strong></div><div><span>${i18n.estimatedLead}</span><strong>${selected.leadTime}</strong></div><div><span>${i18n.availableIn}</span><strong>${selected.regions.join(' · ')}</strong></div></div></div><div class="detail-card"><span class="story-kicker">${i18n.priceLadder}</span><div class="price-ladder"><div><span>Case</span><strong>${currency(selected.priceCase)}</strong></div><div><span>Pallet</span><strong>${currency(selected.pricePallet)}</strong></div><div><span>${i18n.compare}</span><strong>${currency(selected.comparePrice)}</strong></div></div><p class="muted-line">${selected.targetHint}</p></div></div>
        <div class="detail-card"><span class="story-kicker">${i18n.storyLabel}</span><p>${selected.story}</p><div class="video-slot full">▶ ${selected.videoTitle}</div></div>
        <div class="product-actions spread"><button class="secondary-button" onclick="state.requestForm.productId='${selected.id}'; state.requestForm.unit='${state.selectedUnit}'; state.requestForm.quantity=${state.selectedQty}; state.requestForm.targetPrice=${Number((unitPrice(selected, state.selectedUnit)*0.95).toFixed(2))}; setTab('negotiate')">${i18n.priceMatch}</button><button class="primary-button" onclick="addToCart('${selected.id}','${state.selectedUnit}',${state.selectedQty})">${i18n.addToCart}</button></div>
      </section>
    </div>`;
}

function negotiateView() {
  const i18n = t();
  return `
    <div class="page-stack">
      <section class="hero-card hero-card--light"><div class="hero-card__topline">${badge(i18n.priceMatch)}<span class="light-kicker">Market feedback</span></div><h1>${i18n.buyMoreSaveMore}</h1><p>${i18n.negotiationIntro}</p></section>
      <section class="section-block">
        <div class="section-header compact-header"><h2>${i18n.priceMatch}</h2>${badge(state.requestMessage ? (state.lang === 'en' ? 'Updated' : '已更新') : 'Live')}</div>
        <div class="form-grid">
          <label><span>${i18n.allProducts}</span><select onchange="updateRequestField('productId', this.value)">${products.map((product) => `<option value="${product.id}" ${product.id === state.requestForm.productId ? 'selected' : ''}>${product.name}</option>`).join('')}</select></label>
          <label><span>${i18n.directOrder}</span><select onchange="updateRequestField('unit', this.value)"><option value="case" ${state.requestForm.unit === 'case' ? 'selected' : ''}>${i18n.buyCase}</option><option value="pallet" ${state.requestForm.unit === 'pallet' ? 'selected' : ''}>${i18n.buyPallet}</option></select></label>
          <label><span>${i18n.quantity}</span><input type="number" min="1" value="${state.requestForm.quantity}" oninput="updateRequestField('quantity', this.value)" /></label>
          <label><span>${i18n.targetPrice}</span><input type="number" min="0" step="0.1" value="${state.requestForm.targetPrice || ''}" oninput="updateRequestField('targetPrice', this.value)" /></label>
          <label class="full-span"><span>${i18n.source}</span><input value="${state.requestForm.source}" oninput="updateRequestField('source', this.value)" placeholder="${state.lang === 'en' ? 'e.g. competitor name / cash & carry quote / buyer target' : '例如：竞争对手 / cash & carry 报价 / 买家目标价'}" /></label>
          <label class="full-span"><span>${i18n.note}</span><textarea rows="4" oninput="updateRequestField('note', this.value)" placeholder="${state.lang === 'en' ? 'Add useful context: weekly volume, delivery need, grouped import timing, etc.' : '补充说明，例如每周用量、是否需要送货、是否能等下一批拼柜等。'}">${state.requestForm.note}</textarea></label>
        </div>
        ${state.requestMessage ? `<div class="status-banner">${state.requestMessage}</div>` : ''}
        <div class="product-actions spread margin-top"><button class="secondary-button" onclick="state.requestMessage=''; render()">${state.lang === 'en' ? 'Clear message' : '清除提示'}</button><button class="primary-button" onclick="submitNegotiation()">${i18n.submit}</button></div>
      </section>
      <section class="section-block"><div class="section-header compact-header"><h2>${i18n.activeRequests}</h2>${badge(`${state.requests.length} live`)}</div><div class="request-list">${state.requests.map((request) => {const product = getProduct(request.productId); const cls = request.status.toLowerCase().replace(/\s+/g, '-'); return `<article class="request-card"><div class="request-card__header"><div><span class="story-kicker">${request.id}</span><h3>${product.name}</h3></div><span class="request-state request-state--${cls}">${request.status}</span></div><div class="request-card__grid"><div><span>${i18n.targetPrice}</span><strong>${currency(request.targetPrice)}</strong></div><div><span>${i18n.quantity}</span><strong>${request.quantity} ${request.unit}</strong></div><div><span>${i18n.source}</span><strong>${request.source}</strong></div><div><span>${i18n.status}</span><strong>${request.submittedAt}</strong></div></div><p>${request.note}</p></article>`;}).join('')}</div></section>
    </div>`;
}

function offersView() {
  const i18n = t();
  return `
    <div class="page-stack">
      <section class="hero-card hero-card--green"><div class="hero-card__topline">${badge(i18n.offerBoard)}<span class="light-kicker">${i18n.promoMedia}</span></div><h1>Promotions, campaigns and buy-more logic</h1><p>Keep the customer-facing side simple: show the offer, the condition and the action. The backend rules can remain flexible.</p></section>
      <div class="offer-grid">
        <article class="offer-card offer-card--white"><span class="story-kicker">${i18n.campaign}</span><h3>Own-brand packaging combo</h3><p>Buy JL bowl lids + sauce cups together and unlock up to 8.5% savings plus route priority.</p><div class="offer-card__footer"><strong>${currency(16.4)} / pallet from</strong><span>JL Select margin builder</span></div></article>
        <article class="offer-card offer-card--orange"><span class="story-kicker">${i18n.buyMoreSaveMore}</span><h3>Container planner window</h3><p>Order during the current 20-day planning cycle and get projected grouped-import pricing before committing.</p><div class="offer-card__footer"><strong>04 Apr → 15 Apr → 30 May</strong><span>${i18n.routePlanner}</span></div></article>
        <article class="offer-card offer-card--green"><span class="story-kicker">Supplier story</span><h3>Supplier launch kit</h3><p>Leave space for logos, campaign copy, short video, sample bundles and sales talking points.</p><div class="video-slot full">▶ Product / promo video slot</div></article>
      </div>
      <section class="section-block"><div class="section-header compact-header"><h2>${i18n.regionMap}</h2>${badge('Rollout')}</div><div class="region-board">${regions.map((region, index) => `<div class="region-card ${region === state.region ? 'region-card--active' : ''}"><span>Phase ${index + 1}</span><strong>${region}</strong><p>${region === 'Birmingham' ? 'Primary launch city. Full route, strongest packaging and dry-goods coverage.' : region === 'Oxford' ? 'Selective route open. Strong takeaway and university-area demand.' : region === 'Cambridge' ? 'Open to invited customers and supplier promotions.' : 'Pipeline region with strong buyer potential and campaign visibility.'}</p></div>`).join('')}</div></section>
    </div>`;
}

function accountView() {
  const i18n = t();
  return `
    <div class="page-stack">
      <section class="profile-card"><div class="profile-card__header"><div><span class="story-kicker">${i18n.profile}</span><h2>Golden Wok Birmingham</h2><p>${i18n.accountSummary}</p></div><div class="profile-avatar">GW</div></div><div class="profile-metrics"><div class="metric-box"><span>${i18n.customerLevel}</span><strong>Partner A</strong></div><div class="metric-box"><span>${i18n.yourRegion}</span><strong>${state.region}</strong></div><div class="metric-box"><span>${i18n.rewardCode}</span><strong>JL-BHX-204</strong></div></div></section>
      <section class="analytics-grid"><article class="stats-card"><span>${i18n.spend}</span><strong>${currency(1490)}</strong><p>+12.8% vs last month</p></article><article class="stats-card"><span>${i18n.rebate}</span><strong>${currency(96)}</strong><p>Driven by JL packaging & broth base</p></article><article class="stats-card"><span>${i18n.referrals}</span><strong>${currency(54)}</strong><p>2 invited stores still active</p></article><article class="stats-card"><span>Route priority</span><strong>Tier 1</strong><p>Earlier route confirmation on mixed orders</p></article></section>
      <section class="section-block"><div class="section-header compact-header"><h2>${i18n.monthlyTrend}</h2>${badge(state.lang === 'en' ? 'Clear and commercial' : '清楚且有商业价值')}</div><div class="chart-card"><div class="chart-grid">${monthlySpend.map((value, index) => `<div class="chart-column"><div class="chart-bar chart-bar--primary" style="height:${Math.max(36, value / 18)}px"></div><div class="chart-bar chart-bar--secondary" style="height:${Math.max(18, monthlySavings[index] * 0.9)}px"></div><span>${['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr'][index]}</span></div>`).join('')}</div><div class="chart-legend"><span><i class="legend-dot legend-dot--primary"></i> Spend</span><span><i class="legend-dot legend-dot--secondary"></i> Savings</span></div></div></section>
      <section class="section-block"><div class="section-header compact-header"><h2>AI advisor preview</h2><button class="link-button">${i18n.unlock}</button></div><div class="insight-list"><div class="insight-card"><strong>AI Suggestion 01</strong><p>Move 35% of your packaging spend to JL Select and your average monthly savings could increase by ~£84.</p></div><div class="insight-card"><strong>AI Suggestion 02</strong><p>If you align rice and coconut milk on the same 20-day plan, your landed cost should improve versus weekly ad-hoc buying.</p></div><div class="insight-card"><strong>AI Suggestion 03</strong><p>You buy more sauce cups than bowl lids this month. Consider switching the combo offer to improve rebate efficiency.</p></div></div></section>
    </div>`;
}

function ordersOverlay() {
  const i18n = t();
  const summary = cartSummary();
  return `<div class="orders-sheet ${state.showOrders ? 'orders-sheet--open' : ''}">
    <div class="orders-sheet__header"><div><span class="story-kicker">${i18n.orderCenter}</span><h3>${i18n.cart} · ${summary.lines.length} items</h3></div><button class="icon-button" onclick="toggleOrders(false)">✕</button></div>
    <section class="sheet-block"><div class="section-header compact-header"><h4>${i18n.cart}</h4><span class="light-kicker">Demo checkout generates an order record and clears the cart.</span></div>${summary.lines.length ? `<div class="sheet-list">${summary.lines.map((line) => `<div class="sheet-item"><div><strong>${line.product.name}</strong><p>${line.unit} · ${currency(line.price)} · ${line.product.casePack}</p></div><div class="sheet-item__side"><div class="stepper compact-stepper"><button onclick="updateCart('${line.product.id}','${line.unit}',-1)">−</button><span>${line.quantity}</span><button onclick="updateCart('${line.product.id}','${line.unit}',1)">＋</button></div><strong>${currency(line.subtotal)}</strong></div></div>`).join('')}</div>` : `<p class="empty-state">${i18n.emptyCart}</p>`}<div class="checkout-card"><div><span>${i18n.deliveryWindow}</span><strong>${state.region === 'Birmingham' ? 'Tue / Thu · 09:00-13:00' : 'By regional approval'}</strong></div><div><span>${state.lang === 'en' ? 'Total value' : '总金额'}</span><strong>${currency(summary.total)}</strong></div></div><button class="primary-button full-width" onclick="createDemoOrder()" ${summary.lines.length ? '' : 'disabled'}>${i18n.checkout}</button></section>
    <section class="sheet-block"><div class="section-header compact-header"><h4>${state.lang === 'en' ? 'Open orders' : '进行中订单'}</h4>${badge(`${state.orders.length} records`)}</div><div class="sheet-list">${state.orders.map((order, index) => `<article class="order-card"><div class="request-card__header"><div><span class="story-kicker">${order.id}</span><h3>${order.title}</h3></div><span class="request-state request-state--${order.status.toLowerCase().replace(/\s+/g, '-')}">${order.status}</span></div><div class="request-card__grid"><div><span>${i18n.deliveryWindow}</span><strong>${order.deliveryWindow}</strong></div><div><span>${i18n.orderValue}</span><strong>${currency(order.total)}</strong></div><div><span>${i18n.status}</span><strong>${order.eta}</strong></div><div><span>${state.lang === 'en' ? 'Lines' : '明细数'}</span><strong>${order.items.length}</strong></div></div><p>${order.notes}</p><button class="secondary-button" onclick="reorder(${index})">${i18n.reorder}</button></article>`).join('')}</div></section>
  </div>`;
}

function mainView() {
  const i18n = t();
  const body = state.tab === 'home' ? homeView() : state.tab === 'catalog' ? catalogView() : state.tab === 'negotiate' ? negotiateView() : state.tab === 'offers' ? offersView() : accountView();
  return `
    <main class="app-bg">
      <div class="desktop-copy">
        <span class="story-kicker">JL B2B Frontend Demo</span>
        <h1>Clean, mobile-first, negotiation-ready.</h1>
        <p>This frontend demo turns your sketch and business logic into a polished customer-facing flow: login, homepage, category browsing, product detail, negotiation, promotions, account analytics and order centre.</p>
        <div class="desktop-points"><div><strong>✓</strong><span>Own-brand products, campaigns, supplier story slots and regional rollout logic.</span></div><div><strong>✓</strong><span>Case / pallet pricing, price-match submission, order centre and reorder flow.</span></div><div><strong>✓</strong><span>Account analytics, savings view, referral code and AI advisor preview.</span></div></div>
      </div>
      <div class="device-shell">
        <header class="app-header"><div><span class="story-kicker">JL TradeFlow</span><h1>${currentTabLabel()}</h1></div><div class="header-actions"><button class="icon-button" onclick="setLang()">${i18n.switchLang}</button><button class="icon-button" onclick="toggleOrders(true)">🛒</button></div></header>
        <div class="scroll-area"><div class="landing-strip">${i18n.landingStrip}</div>${body}</div>
        <nav class="bottom-nav">${tabs.map((tab) => `<button class="bottom-nav__item ${state.tab === tab.key ? 'bottom-nav__item--active' : ''}" onclick="setTab('${tab.key}')">${icon(tab.icon)}<span>${state.lang === 'en' ? tab.en : tab.zh}</span></button>`).join('')}</nav>
        ${ordersOverlay()}
      </div>
    </main>`;
}

function loginView() {
  const i18n = t();
  return `
    <main class="app-bg">
      <div class="device-shell login-shell">
        <div class="login-card">
          <div class="logo-lockup"><div class="logo-mark">JL</div><div><span class="story-kicker">TradeFlow Demo</span><h1>JL Wholesale Portal</h1></div></div>
          <p>${i18n.loginHint}</p>
          <div class="form-grid login-grid">
            <label><span>${i18n.email}</span><input value="buyer@goldenwok.co.uk" /></label>
            <label><span>${i18n.password}</span><input type="password" value="Demo12345" /></label>
            <label><span>${i18n.invite}</span><input value="JL-BHX-204" /></label>
          </div>
          <div class="product-actions spread margin-top"><button class="secondary-button" onclick="setLang()">${i18n.switchLang}</button><button class="primary-button" onclick="setLoggedIn(true)">${i18n.start}</button></div>
          <div class="login-footer"><button class="link-button">${i18n.newApplicant}</button><button class="link-button" onclick="setLoggedIn(true)">${i18n.useDemo}</button></div>
        </div>
      </div>
    </main>`;
}

function render() {
  document.getElementById('app').innerHTML = state.loggedIn ? mainView() : loginView();
}

window.setLang = setLang;
window.setRegion = setRegion;
window.setTab = setTab;
window.setCategory = setCategory;
window.setLoggedIn = setLoggedIn;
window.updateQuery = updateQuery;
window.openProduct = openProduct;
window.setSelectedUnit = setSelectedUnit;
window.updateSelectedQty = updateSelectedQty;
window.addToCart = addToCart;
window.updateCart = updateCart;
window.toggleOrders = toggleOrders;
window.updateRequestField = updateRequestField;
window.submitNegotiation = submitNegotiation;
window.createDemoOrder = createDemoOrder;
window.reorder = reorder;
window.state = state;
window.render = render;

render();
