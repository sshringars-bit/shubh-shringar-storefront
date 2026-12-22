/* Shubh Shringar Creations - store data.
   This file is written by admin.html ("Download update package"). You can also edit it by hand.
   Upload it next to index.html to publish product changes. */
window.STORE = {
  nextId: 23,
  categories: [
  {"slug":"brooch","name":"Brooch","icon":"💎","color":"#f3dfe3"},
  {"slug":"wedding","name":"Wedding Articles","icon":"💍","color":"#f7e6c4"},
  {"slug":"home","name":"Home Decor","icon":"🏺","color":"#dfeadf"},
  {"slug":"toran","name":"Toran / Bandhanwar","icon":"🎊","color":"#fde7c8"},
  {"slug":"pooja","name":"Pooja Articles","icon":"🛕","color":"#f6e0b5"},
  {"slug":"bangles","name":"Bangles & Bracelets","icon":"📿","color":"#e9dcf2"}
  ],
  collections: [
  {"slug":"art","name":"Art and Craft Collections","icon":"🎨","grad":"linear-gradient(135deg,#7b3a3f,#b0566a)"},
  {"slug":"kahnaji","name":"Kahna Ji Poshak","icon":"🦚","grad":"linear-gradient(135deg,#2f5d73,#3d8a8f)"},
  {"slug":"wedding-c","name":"Wedding Collection","icon":"👰","grad":"linear-gradient(135deg,#a1702a,#d3a24c)"}
  ],
  products: [
  {"id":1,"name":"Pearl & Kundan Saree Brooch","cat":"brooch","price":249,"mrp":399,"em":"💎","color":"#f3dfe3","best":true,"badge":"Bestseller","desc":"Elegant handcrafted brooch with pearls and kundan work. Perfect for sarees, dupattas and festive outfits.","specs":{"Material":"Alloy, pearls, kundan","Finish":"Gold tone","Care":"Keep dry, avoid perfume"}},
  {"id":2,"name":"Peacock Design Brooch","cat":"brooch","price":199,"mrp":349,"em":"🦚","color":"#e0eef0","isNew":true,"desc":"Colourful peacock brooch with fine detailing, a beautiful finishing touch for ethnic wear.","specs":{"Material":"Alloy, stones","Finish":"Antique gold"}},
  {"id":3,"name":"Decorated Wedding Kalash Set","cat":"wedding","price":899,"mrp":1299,"em":"🏺","color":"#f7e6c4","best":true,"coll":["wedding-c"],"badge":"Wedding","desc":"Beautifully decorated kalash set for wedding rituals and griha pravesh, ready to use.","specs":{"Includes":"Kalash, coconut cover, decoration","Occasion":"Wedding, pooja"}},
  {"id":4,"name":"Bridal Haldi Kumkum Thali","cat":"wedding","price":749,"mrp":999,"em":"🪔","color":"#fbe3b6","coll":["wedding-c"],"desc":"Decorative thali with bowls for haldi, kumkum and rice. A traditional piece for wedding functions.","specs":{"Material":"Metal, fabric decoration","Includes":"Thali, 3 bowls"}},
  {"id":5,"name":"Wedding Gift Hamper Box","cat":"wedding","price":1299,"mrp":1699,"em":"🎁","color":"#f9d3da","isNew":true,"coll":["wedding-c"],"badge":"Gift","desc":"Curated gift hamper box for weddings, with decor items and a greeting card. Can be customised.","specs":{"Customisation":"Available on request"}},
  {"id":6,"name":"Handpainted Wall Hanging","cat":"home","price":649,"mrp":899,"em":"🖼️","color":"#dfeadf","coll":["art"],"desc":"Handpainted wall hanging that adds a traditional touch to living rooms and entrances.","specs":{"Material":"Wood, paint","Size":"Approx 12 inch"}},
  {"id":7,"name":"Brass Finish Decorative Urli","cat":"home","price":549,"mrp":749,"em":"🏺","color":"#e8e3cf","best":true,"desc":"Decorative urli bowl for floating flowers and candles. Great for tables and entrances.","specs":{"Material":"Metal, brass finish","Diameter":"Approx 10 inch"}},
  {"id":8,"name":"Embroidered Cushion Covers (Set of 2)","cat":"home","price":599,"mrp":799,"em":"🛋️","color":"#f5dede","desc":"Traditional embroidered cushion covers that bring colour to your sofa and bed.","specs":{"Size":"16 x 16 inch","Pack":"Set of 2"}},
  {"id":9,"name":"Marigold Flower Toran (4 ft)","cat":"toran","price":299,"mrp":449,"em":"🌼","color":"#ffe9a8","best":true,"badge":"Bestseller","desc":"Bright, long-lasting artificial marigold toran for doors and entrances.","specs":{"Length":"4 feet","Material":"Artificial flowers"}},
  {"id":10,"name":"Beaded Door Bandhanwar","cat":"toran","price":349,"mrp":499,"em":"🎊","color":"#fde7c8","isNew":true,"desc":"Handcrafted beaded bandhanwar to decorate your main door for festivals and functions.","specs":{"Length":"Approx 4 feet","Material":"Beads, thread"}},
  {"id":11,"name":"Mirror Work Toran","cat":"toran","price":399,"mrp":549,"em":"🪞","color":"#f9d9ec","desc":"Colourful mirror work toran in traditional design.","specs":{"Material":"Fabric, mirror work"}},
  {"id":12,"name":"Brass Finish Pooja Thali Set","cat":"pooja","price":799,"mrp":1099,"em":"🛕","color":"#f6e0b5","best":true,"desc":"Complete thali set with kalash, diya, incense holder and bowls for daily pooja and gifting.","specs":{"Material":"Brass finish","Includes":"Thali, kalash, diya, bowls"}},
  {"id":13,"name":"Silver Plated Ganesh Idol","cat":"pooja","price":999,"mrp":1399,"em":"🐘","color":"#e4e9f2","desc":"Beautifully finished Ganesh idol for pooja room, car dashboard and gifting.","specs":{"Finish":"Silver plated","Height":"Approx 5 inch"}},
  {"id":14,"name":"Handpainted Diya Set (12 pcs)","cat":"pooja","price":349,"mrp":499,"em":"🪔","color":"#fde7c8","isNew":true,"coll":["art"],"desc":"Set of 12 handpainted clay diyas, ideal for festivals and pooja decoration.","specs":{"Pack":"12 pieces","Material":"Clay"}},
  {"id":15,"name":"Laddu Gopal Poshak Set","cat":"pooja","price":249,"mrp":349,"em":"🦚","color":"#d9ecee","best":true,"coll":["kahnaji"],"badge":"Popular","desc":"Soft, beautifully stitched poshak set for Laddu Gopal with matching mukut.","specs":{"Includes":"Dress, mukut","Size":"Please choose your size on WhatsApp"}},
  {"id":16,"name":"Laddu Gopal Mukut & Bansuri Set","cat":"pooja","price":199,"mrp":299,"em":"🎶","color":"#e1ecf5","coll":["kahnaji"],"desc":"Decorated mukut and bansuri set to complete your Kahna Ji shringar.","specs":{"Includes":"Mukut, bansuri"}},
  {"id":17,"name":"Silk Thread Bangles Set (6 pcs)","cat":"bangles","price":299,"mrp":449,"em":"📿","color":"#e9dcf2","best":true,"desc":"Handmade silk thread bangles in rich colours, perfect for weddings and festivals.","specs":{"Pack":"6 pieces","Sizes":"2.4, 2.6, 2.8"}},
  {"id":18,"name":"Kundan Bracelet","cat":"bangles","price":399,"mrp":599,"em":"✨","color":"#f3e6c8","isNew":true,"desc":"Delicate kundan bracelet with an adjustable closure.","specs":{"Material":"Alloy, kundan","Size":"Adjustable"}},
  {"id":19,"name":"Macrame Wall Hanging","cat":"home","price":699,"mrp":899,"em":"🧵","color":"#efe3d6","isNew":true,"coll":["art"],"badge":"Handmade","desc":"Hand-knotted cotton macrame wall piece for living rooms and bedrooms.","specs":{"Material":"Cotton cord","Size":"Approx 24 inch"}},
  {"id":20,"name":"Handmade Paper Lanterns (Set of 3)","cat":"home","price":449,"mrp":599,"em":"🏮","color":"#fdd9d0","coll":["art"],"desc":"Colourful lanterns that brighten balconies and party corners.","specs":{"Pack":"Set of 3"}},
  {"id":21,"name":"Test 1","cat":"brooch","price":299,"mrp":500,"em":"💎","color":"#f3dfe3","imgs":["images/p21-k362ys.jpg"],"desc":""},
  {"id":22,"name":"Ladki Wale Brooch","cat":"brooch","price":599,"mrp":999,"em":"💎","color":"#f3dfe3","best":true,"badge":"Best Seller","coll":["art"],"imgs":["images/p22-2ydj85.jpg","images/p22-m31wmi.jpg","images/p22-1nqlu25.jpg","images/p22-2ydj85.jpg","images/p22-14wc3s2.jpg"],"desc":"10 Pcs Pairs, stunning style, Limited stock for wedding"}
  ]
};
