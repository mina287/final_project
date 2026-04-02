/* ===== SupplyBridge — Static Fallback Data ===== */
/* Used when the REST API is unavailable (e.g. local file:// access) */

window.SB_DATA = {
  suppliers: [
    { id:'s1', name:'Delta Fresh Foods', category:'food', location:'Cairo',
      description:'Leading distributor of fresh and frozen food products across Egypt. Specialising in dairy, meats, and packaged goods for B2B buyers.',
      products_count:47, min_order:'5,000 EGP', verified:true, rating:4.8, logo_letter:'D',
      tags:['Dairy','Frozen','Meats','Packaged'], featured:true },
    { id:'s2', name:'TechSource Egypt', category:'electronics', location:'Alexandria',
      description:'Wholesale supplier of consumer electronics, components, and smart devices. Authorised distributor for several international brands.',
      products_count:120, min_order:'10,000 EGP', verified:true, rating:4.7, logo_letter:'T',
      tags:['Mobiles','Laptops','Components','Smart Devices'], featured:true },
    { id:'s3', name:'NileBuild Materials', category:'construction', location:'Cairo',
      description:'Comprehensive building materials supplier: cement, steel, tiles, insulation. Bulk pricing for contractors and developers.',
      products_count:85, min_order:'15,000 EGP', verified:true, rating:4.6, logo_letter:'N',
      tags:['Cement','Steel','Tiles','Insulation'], featured:true },
    { id:'s4', name:'Giza Textile Mills', category:'textiles', location:'Giza',
      description:'High-quality cotton and polyester fabrics in bulk. Serving garment factories and retail brands since 1990.',
      products_count:62, min_order:'3,000 EGP', verified:true, rating:4.5, logo_letter:'G',
      tags:['Cotton','Polyester','Denim','Linen'], featured:true },
    { id:'s5', name:'SinaChem Industries', category:'chemicals', location:'Suez',
      description:'Industrial chemicals and raw materials for manufacturing. Strict quality controls and full safety documentation.',
      products_count:38, min_order:'8,000 EGP', verified:false, rating:4.2, logo_letter:'S',
      tags:['Solvents','Pigments','Acids','Polymers'], featured:false },
    { id:'s6', name:'Alexandria Plastics Co.', category:'industrial', location:'Alexandria',
      description:'Plastic packaging, pipes, and industrial components. Custom orders accepted for large quantities.',
      products_count:54, min_order:'7,000 EGP', verified:true, rating:4.4, logo_letter:'A',
      tags:['Packaging','Pipes','Containers','Films'], featured:false },
    { id:'s7', name:'Misr Organic Farm', category:'food', location:'Beheira',
      description:'Certified organic produce: vegetables, herbs, and fruits delivered fresh from the Delta to your warehouse.',
      products_count:29, min_order:'2,000 EGP', verified:true, rating:4.9, logo_letter:'M',
      tags:['Organic','Vegetables','Herbs','Fruits'], featured:false },
    { id:'s8', name:'Cairo Steel Works', category:'construction', location:'10th of Ramadan',
      description:'Reinforcement steel bars, I-beams and structural steel for large-scale construction projects.',
      products_count:18, min_order:'25,000 EGP', verified:true, rating:4.5, logo_letter:'C',
      tags:['Rebar','I-Beams','Structural','Galvanised'], featured:false },
    { id:'s9', name:'LuxThread Garments', category:'textiles', location:'Mahalla',
      description:'Ready-made garments and custom clothing manufacturing for private label brands and export.',
      products_count:43, min_order:'5,000 EGP', verified:false, rating:4.3, logo_letter:'L',
      tags:['T-Shirts','Trousers','Uniforms','Sportswear'], featured:false },
    { id:'s10', name:'PowerGrid Electronics', category:'electronics', location:'Cairo',
      description:'Electrical panels, cables, and power distribution equipment for commercial and industrial use.',
      products_count:67, min_order:'12,000 EGP', verified:true, rating:4.6, logo_letter:'P',
      tags:['Cables','Panels','Switches','UPS'], featured:false }
  ],

  products: [
    { id:'p1', name:'Full-Cream UHT Milk 1L', category:'food', supplier_name:'Delta Fresh Foods', supplier_id:'s1',
      price:28, unit:'carton (24 units)', moq:50, emoji:'🥛',
      description:'Full-cream UHT milk 1L packs, 24-unit cartons. Long shelf life. Ideal for hotels, restaurants, and retailers.',
      featured:true, in_stock:true },
    { id:'p2', name:'Frozen Chicken Breast 1kg', category:'food', supplier_name:'Delta Fresh Foods', supplier_id:'s1',
      price:145, unit:'kg', moq:100, emoji:'🍗',
      description:'Grade-A frozen chicken breast, IQF processed. Available in 1kg sealed bags. Cold-chain delivery.',
      featured:true, in_stock:true },
    { id:'p3', name:'Samsung Galaxy A25 5G', category:'electronics', supplier_name:'TechSource Egypt', supplier_id:'s2',
      price:9500, unit:'piece', moq:10, emoji:'📱',
      description:'Samsung Galaxy A25 5G sealed in original packaging. Official warranty. Bulk pricing available.',
      featured:true, in_stock:true },
    { id:'p4', name:'Laptop Core i5 13th Gen', category:'electronics', supplier_name:'TechSource Egypt', supplier_id:'s2',
      price:32000, unit:'piece', moq:5, emoji:'💻',
      description:'Business-grade laptops, Core i5 13th gen, 8GB RAM, 512GB SSD. Multiple brands available.',
      featured:true, in_stock:true },
    { id:'p5', name:'Portland Cement 50kg Bag', category:'construction', supplier_name:'NileBuild Materials', supplier_id:'s3',
      price:220, unit:'bag', moq:500, emoji:'🏗️',
      description:'Grade 42.5 Portland cement, 50kg bags. Consistent quality for all structural applications.',
      featured:true, in_stock:true },
    { id:'p6', name:'Rebar Steel 12mm (6m)', category:'construction', supplier_name:'Cairo Steel Works', supplier_id:'s8',
      price:380, unit:'rod', moq:200, emoji:'🔩',
      description:'12mm diameter ribbed reinforcement steel bars, 6m length. High tensile grade 60.',
      featured:false, in_stock:true },
    { id:'p7', name:'Egyptian Cotton Fabric (per metre)', category:'textiles', supplier_name:'Giza Textile Mills', supplier_id:'s4',
      price:85, unit:'metre', moq:500, emoji:'🧵',
      description:'Premium 100% Egyptian cotton fabric. 180g/m². Available in white and natural. Ideal for garment production.',
      featured:true, in_stock:true },
    { id:'p8', name:'Polyester Blend Fabric (per metre)', category:'textiles', supplier_name:'Giza Textile Mills', supplier_id:'s4',
      price:45, unit:'metre', moq:1000, emoji:'🎨',
      description:'65/35 polyester-cotton blend. 150cm width. Available in 40+ colours. Bulk rolls.',
      featured:false, in_stock:true },
    { id:'p9', name:'Industrial Solvent IPA 99%', category:'chemicals', supplier_name:'SinaChem Industries', supplier_id:'s5',
      price:420, unit:'litre', moq:200, emoji:'⚗️',
      description:'Isopropyl alcohol 99% purity for industrial cleaning and manufacturing. Safety data sheet included.',
      featured:false, in_stock:true },
    { id:'p10', name:'HDPE Plastic Pipes 2 inch', category:'industrial', supplier_name:'Alexandria Plastics Co.', supplier_id:'s6',
      price:95, unit:'metre', moq:1000, emoji:'🪣',
      description:'High-density polyethylene pipes. 2 inch diameter, 6m lengths. UV-resistant for outdoor use.',
      featured:false, in_stock:true },
    { id:'p11', name:'Organic Tomatoes (Box 10kg)', category:'food', supplier_name:'Misr Organic Farm', supplier_id:'s7',
      price:180, unit:'box', moq:20, emoji:'🍅',
      description:'Certified organic tomatoes, 10kg boxes. Harvested to order. Delivered fresh within 24 hours.',
      featured:false, in_stock:true },
    { id:'p12', name:'NYY Electric Cable 4mm²', category:'electronics', supplier_name:'PowerGrid Electronics', supplier_id:'s10',
      price:38, unit:'metre', moq:500, emoji:'⚡',
      description:'NYY armoured electric cable 4mm², 0.6/1kV rated. Suitable for underground and industrial use.',
      featured:false, in_stock:true }
  ]
};

/* Helper: fetch with local fallback */
window.sbFetch = async function(table) {
  try {
    const res = await fetch('tables/' + table + '?limit=200');
    if (!res.ok) throw new Error('API error');
    const json = await res.json();
    if (json && json.data) return json.data;
    throw new Error('No data');
  } catch(e) {
    // Fallback to static data
    return window.SB_DATA[table] || [];
  }
};

/* Helper: post with graceful fail */
window.sbPost = async function(table, payload) {
  try {
    const res = await fetch('tables/' + table, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    return await res.json();
  } catch(e) {
    // Offline — just return the payload with a fake id
    return { ...payload, id: 'local-' + Date.now() };
  }
};
