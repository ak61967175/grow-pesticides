// Product Data (All products details)
const products = {

1: {
title: "Beta Thol",
category: "Insecticide",
image: "../assets/betasol.jpg",
description: "Beta Thol is a powerful pyrethroid insecticide containing Bifenthrin 10%. It provides fast knockdown and strong residual control against a wide range of chewing and sucking pests.",
features: [
"Fast knockdown of insect pests.",
"Long residual protection.",
"Broad-spectrum insect control."
],
pestsControlled: ["Aphids","Whiteflies","Thrips","Caterpillars"],
cropsUsedFor: ["Vegetables","Cotton","Fruit Trees"],
activeIngredient: "Bifenthrin 10%",
subtitle: "Bifenthrin 10%"
},

2: {
title: "Amida TOP",
category: "Insecticide",
image: "../assets/amidatop.jpg",
description: "Amida TOP is a systemic insecticide containing Imidacloprid 35% SC used to control sucking insects by penetrating plant tissues and protecting crops internally.",
features: [
"Systemic protection inside the plant.",
"Highly effective against sucking insects.",
"Long lasting control."
],
pestsControlled: ["Aphids","Whiteflies","Leafhoppers","Thrips"],
cropsUsedFor: ["Vegetables","Potatoes","Fruit Trees"],
activeIngredient: "Imidacloprid 35% SC",
subtitle: "Imidacloprid 35% SC"
},

3: {
title: "Cloro Top",
category: "Insecticide",
image: "../assets/clorotop.jpg",
description: "Cloro Top contains Chlorpyrifos 48% EC, a powerful insecticide effective against soil and foliar pests in many agricultural crops.",
features: [
"Strong contact and stomach action.",
"Effective soil pest control.",
"Reliable field performance."
],
pestsControlled: ["Cutworms","Armyworms","Termites","Root worms"],
cropsUsedFor: ["Corn","Wheat","Vegetables"],
activeIngredient: "Chlorpyrifos 48% EC",
subtitle: "Chlorpyrifos 48% EC"
},

4: {
title: "Delta Top",
category: "Insecticide",
image: "../assets/delta_top.jpg",
description: "Delta Top contains Deltamethrin 5% EC and provides fast knockdown and long residual control against many insect pests.",
features: [
"Very fast insect knockdown.",
"Low application rates.",
"Long lasting protection."
],
pestsControlled: ["Caterpillars","Beetles","Leaf miners"],
cropsUsedFor: ["Vegetables","Fruit Trees","Field Crops"],
activeIngredient: "Deltamethrin 5% EC",
subtitle: "Deltamethrin 5% EC"
},

5: {
title: "Fendax",
category: "Insecticide",
image: "../assets/fendex.jpg",
description: "Fendax contains Lufenuron 5% SC, an insect growth regulator that disrupts insect development and prevents larvae from completing their life cycle.",
features: [
"Insect growth regulator.",
"Effective against larvae stages.",
"Reduces pest population growth."
],
pestsControlled: ["Caterpillars","Leaf miners","Moths"],
cropsUsedFor: ["Vegetables","Fruit Trees"],
activeIngredient: "Lufenuron 5% SC",
subtitle: "Lufenuron 5% SC"
},

6: {
title: "Lambada Mex",
category: "Insecticide",
image: "../assets/lambada.png",
description: "Lambada Mex combines Lambda-cyhalothrin and Acetamiprid for strong contact and systemic control of many agricultural pests.",
features: [
"Dual active ingredients.",
"Contact and systemic action.",
"Wide pest control spectrum."
],
pestsControlled: ["Aphids","Whiteflies","Thrips","Caterpillars"],
cropsUsedFor: ["Vegetables","Cotton","Fruit Trees"],
activeIngredient: "Lambda-cyhalothrin 10% + Acetamiprid 5% EC",
subtitle: "Lambda-cyhalothrin 10% + Acetamiprid 5% EC"
},

7: {
title: "Estella",
category: "Insecticide",
image: "../assets/strela.jpg",
description: "Estella combines Abamectin and Pyridaben to provide powerful control of mites and difficult pests.",
features: [
"Excellent spider mite control.",
"Dual mode of action.",
"Fast reduction of pest populations."
],
pestsControlled: ["Spider mites","Leaf miners"],
cropsUsedFor: ["Vegetables","Strawberries","Fruit Trees"],
activeIngredient: "Abamectin 1.8% + Pyridaben 15% EC",
subtitle: "Abamectin 1.8% + Pyridaben 15% EC"
},

8: {
title: "Toksan",
category: "Acaricide",
image: "../assets/toksan.jpg",
description: "Toksan contains Abamectin 1.8% and is widely used to control mites and leaf miners in vegetables and fruit crops.",
features: [
"Strong mite control.",
"Translaminar activity.",
"Improves crop health."
],
pestsControlled: ["Spider mites","Leaf miners"],
cropsUsedFor: ["Vegetables","Fruit Trees"],
activeIngredient: "Abamectin 1.8%",
subtitle: "Abamectin 1.8%"
},

9: {
title: "Topstar",
category: "Fungicide",
image: "../assets/topstar.jpg",
description: "Topstar combines Azoxystrobin and Difenoconazole for strong preventive and curative control of fungal diseases.",
features: [
"Dual fungicide formulation.",
"Systemic plant protection.",
"Broad spectrum disease control."
],
pestsControlled: ["Powdery mildew","Leaf spot","Rust"],
cropsUsedFor: ["Vegetables","Grapes","Fruit Trees"],
activeIngredient: "Azoxystrobin 20% + Difenoconazole 12.5%",
subtitle: "Azoxystrobin 20% + Difenoconazole 12.5%"
},

10: {
title: "Grow Iron",
category: "Insecticide",
image: "../assets/iron.png",
description: "Grow Iron contains Iron EDDHA 6% ortho-ortho used to correct iron deficiency and improve plant growth.",
features: [
"Highly stable chelated iron.",
"Quick correction of chlorosis.",
"Improves leaf color."
],
pestsControlled: ["Iron Chlorosis"],
cropsUsedFor: ["Citrus","Grapes","Vegetables"],
activeIngredient: "Iron EDDHA 6% ortho ortho",
subtitle: "Iron EDDHA 6% ortho ortho"
},

11: {
title: "kabisat",
category: "Insecticide",
image: "../assets/kabisat.png",
description: "Kabisat is a mineral winter oil used to control overwintering insects and mites in orchards.",
features: [
"Controls dormant pests.",
"Safe winter application.",
"Improves pesticide efficiency."
],
pestsControlled: ["Scale insects","Mites","Aphid eggs"],
cropsUsedFor: ["Citrus","Apple","Peach"],
activeIngredient: "Mineral Oil 80%",
subtitle: "Mineral Oil 80%"
},

12: {
title: "Mexazim",
category: "Insecticide",
image: "../assets/mexazim.png",
description: "Mexazim contains Carbendazim 50% SC, a systemic fungicide used to control many plant diseases.",
features: [
"Systemic fungicide action.",
"Controls leaf and root diseases.",
"Improves plant health."
],
pestsControlled: ["Powdery mildew","Leaf spot","Root rot"],
cropsUsedFor: ["Vegetables","Wheat","Rice"],
activeIngredient: "Carbendazim 50% SC",
subtitle: "Carbendazim 50% SC"
},

13: {
title: "MicroMix Plus",
category: "Insecticide",
image: "../assets/micromix.png",
description: "MicroMix Plus is a blend of micronutrients chelated with EDTA for improved plant nutrition.",
features: [
"Balanced micronutrient formula.",
"High absorption rate.",
"Improves plant growth."
],
pestsControlled: ["Micronutrient deficiency"],
cropsUsedFor: ["Vegetables","Fruit Trees","Field Crops"],
activeIngredient: "Chelated micronutrient mix",
subtitle: "Chelated micronutrient mix"
},

14: {
title: "GROW Mn",
category: "Insecticide",
image: "../assets/mn.png",
description: "GROW Mn provides manganese EDTA 13% to improve photosynthesis and plant enzyme activity.",
features: [
"Corrects manganese deficiency.",
"Improves photosynthesis.",
"Enhances plant growth."
],
pestsControlled: ["Manganese deficiency"],
cropsUsedFor: ["Vegetables","Citrus"],
activeIngredient: "Manganese EDTA 13%",
subtitle: "Manganese EDTA 13%"
},

15: {
title: "Super Sal",
category: "Insecticide",
image: "../assets/super_sal.png",
description: "Super Sal is a soil treatment used to reduce salinity and improve soil conditions.",
features: [
"Reduces soil salinity.",
"Improves root development.",
"Enhances nutrient uptake."
],
pestsControlled: ["Soil salinity"],
cropsUsedFor: ["Vegetables","Fruit Trees"],
activeIngredient: "Soil salinity treatment",
subtitle: "Soil salinity treatment"
},

16: {
title: "Toflak",
category: "Insecticide",
image: "../assets/toflak.png",
description: "Toflak contains Thiophanate-methyl 70% SC for systemic control of fungal diseases.",
features: [
"Systemic disease protection.",
"Controls many fungal pathogens.",
"Improves crop health."
],
pestsControlled: ["Powdery mildew","Leaf spot","Root rot"],
cropsUsedFor: ["Vegetables","Fruit Trees"],
activeIngredient: "Thiophanate-methyl 70% SC",
subtitle: "Thiophanate-methyl 70% SC"
},

17: {
title: "GROW Zink",
category: "Insecticide",
image: "../assets/zink.png",
description: "GROW Zink contains Zinc EDTA 13% to correct zinc deficiency and improve plant growth.",
features: [
"Corrects zinc deficiency.",
"Improves plant development.",
"Highly available zinc."
],
pestsControlled: ["Zinc deficiency"],
cropsUsedFor: ["Vegetables","Corn"],
activeIngredient: "Zinc EDTA 13%",
subtitle: "Zinc EDTA 13%"
},

18: {
title: "Acitan",
category: "Insecticide",
image: "../assets/acitan.png",
description: "Acitan contains Acetamiprid 20% used to control sucking insects in crops.",
features: [
"Systemic insecticide.",
"Controls aphids and whiteflies.",
"Long lasting protection."
],
pestsControlled: ["Aphids","Whiteflies","Thrips"],
cropsUsedFor: ["Vegetables","Fruit Trees"],
activeIngredient: "Acetamiprid 20%",
subtitle: "Acetamiprid 20%"
},

19: {
title: "Acitan Plus",
category: "Insecticide",
image: "../assets/acitan_plus.png",
description: "Acitan Plus contains Acetamiprid 70% for strong systemic control of sucking pests.",
features: [
"High concentration formula.",
"Powerful pest control.",
"Extended protection."
],
pestsControlled: ["Aphids","Whiteflies","Thrips"],
cropsUsedFor: ["Vegetables","Fruit Trees"],
activeIngredient: "Acetamiprid 70%",
subtitle: "Acetamiprid 70%"
},

20: {
title: "Admeron",
category: "Insecticide",
image: "../assets/Admeron.jpg",
description: "Admeron contains Pyriproxyfen 10% EC, an insect growth regulator that controls pests by disrupting development.",
features: [
"Insect growth regulator.",
"Controls immature pest stages.",
"Excellent whitefly management."
],
pestsControlled: ["Whiteflies","Scale insects"],
cropsUsedFor: ["Vegetables","Cotton"],
activeIngredient: "Pyriproxyfen 10% EC",
subtitle: "Pyriproxyfen 10% EC"
},

21: {
title: "Amida Top 70",
category: "Insecticide",
image: "../assets/amida70.png",
description: "Amida Top 70 contains Imidacloprid 70% providing strong systemic control of sucking insects.",
features: [
"Highly concentrated insecticide.",
"Systemic protection.",
"Effective against aphids and whiteflies."
],
pestsControlled: ["Aphids","Whiteflies","Leafhoppers"],
cropsUsedFor: ["Vegetables","Fruit Trees"],
activeIngredient: "Imidacloprid 70%",
subtitle: "Imidacloprid 70%"
},

22: {
title: "Top Thwit",
category: "Insecticide",
image: "../assets/topswit.jpg",
description: "Top Thwit contains Dimethoate 40% SC used for systemic control of sucking insects in crops.",
features: [
"Systemic and contact action.",
"Reliable pest control.",
"Wide crop usage."
],
pestsControlled: ["Aphids","Leafhoppers","Thrips"],
cropsUsedFor: ["Vegetables","Fruit Trees"],
activeIngredient: "Dimethoate 40% SC",
subtitle: "Dimethoate 40% SC"
}

}; 

// Get product ID from URL
const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get('id');

// Display product details
if (productId && products[productId]) {
    const product = products[productId];
    
    document.getElementById('productTitle').textContent = product.title;
    document.getElementById('productCategory').textContent = product.category;
    document.getElementById('productImage').src = product.image;
    document.getElementById('productDescription').textContent = product.description;
    document.getElementById('productActiveIngredient').textContent = product.activeIngredient;
    document.getElementById('productSubtitle').textContent = product.subtitle;
    
    // Load features
    const featuresList = document.getElementById('productFeatures');
    featuresList.innerHTML = '';
    product.features.forEach(feature => {
        const li = document.createElement('li');
        li.className = 'list-group-item';
        li.innerHTML = `<i class="fas fa-check text-success me-2"></i> ${feature}`;
        featuresList.appendChild(li);
    });
    // pests
const pestsContainer = document.getElementById("productPests");
product.pestsControlled.forEach(pest => {
    const badge = document.createElement("span");
    badge.className = "badge bg-danger me-2 mb-2";
    badge.textContent = pest;
    pestsContainer.appendChild(badge);
});

// crops
const cropsContainer = document.getElementById("productCrops");
product.cropsUsedFor.forEach(crop => {
    const badge = document.createElement("span");
    badge.className = "badge bg-success me-2 mb-2";
    badge.textContent = crop;
    cropsContainer.appendChild(badge);
});
} else {
    document.getElementById('productTitle').textContent = "Product Not Found";
    document.getElementById('productDescription').textContent = "Please select a valid product.";
}



const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        
        // البحث عن الروابط في الناف بار
        const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

        navLinks.forEach(link => {const href = link.getAttribute('href')});
            // إذا كان الرابط هو الصفحة الحالية، نضيف كلاس active
            if (href === currentPage) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            };