var img_index = 0

// image arrays for pages
const whatsthestorymorningglory_images = ["../assets/images/frontcovers/whatsthestorymorningglory.jpg", "../assets/images/backcovers/whatsthestorymorningglory-back.jpg"]

const definitelymaybe_images = ["../assets/images/frontcovers/definitelymaybe.jpg","../assets/images/backcovers/definitelymaybe-back.jpg"]

const beherenow_images = ["../assets/images/frontcovers/beherenow.jpg", "../assets/images/backcovers/beherenow-back.jpg"]

const themasterplan_images = ["../assets/images/frontcovers/themasterplan.jpg","../assets/images/backcovers/themasterplan-back.jpg"]

const standingontheshoulderofgiants_images = ["../assets/images/frontcovers/standingontheshoulderofgiants.jpg", "../assets/images/backcovers/standingontheshoulderofgiants-back.jpg"]

const heathenchemistry_images = ["../assets/images/frontcovers/heathenchemistry.jpg","../assets/images/backcovers/heathenchemistry-back.jpg"]

const dontbelievethetruth_images = ["../assets/images/frontcovers/dontbelievethetruth.jpg","../assets/images/backcovers/dontbelievethetruth-back.jpg"]

const digoutyoursoul_images = ["../assets/images/frontcovers/digoutyoursoul.jpg","../assets/images/backcovers/digoutyoursoul-back.jpg"]

const knebworth1996_images = ["../assets/images/frontcovers/knebworth1996.jpg","../assets/images/backcovers/knebworth1996-back.jpg"]

const nghfb_images = ["../assets/images/frontcovers/noelgallaghershighflyingbirds.jpg","../assets/images/backcovers/nghfb-back.jpg"]

const chasingyesterday_images = ["../assets/images/frontcovers/chasingyesterday.jpg","../assets/images/backcovers/chasingyesterday-back.jpg"]

const councilskies_images = ["../assets/images/frontcovers/councilskies.jpg",'../assets/images/backcovers/councilskies-back.jpg']

const backthewaywecame_images = ["../assets/images/frontcovers/backthewaywecame.jpg","../assets/images/backcovers/backthewaywecame-back.jpg"]

const asyouwere_images = ["../assets/images/frontcovers/asyouwere.jpg","../assets/images/backcovers/asyouwere-back.jpeg"]

const whymewhynot_images = ["../assets/images/frontcovers/whymewhynot.jpg","../assets/images/backcovers/whymewhynot-back.jpg"]

const lgmtv_images = ["../assets/images/frontcovers/liamgallaghermtvunplugged.jpeg","../assets/images/backcovers/lgmtv-back.jpg"]

const thestoneroses_images = ["../assets/images/frontcovers/thestoneroses.jpg","../assets/images/backcovers/thestoneroses-back.jpg"]

const thebends_images = ["../assets/images/frontcovers/thebends.jpg","../assets/images/backcovers/thebends-back.jpg"]

const okcomputer_images = ["../assets/images/frontcovers/okcomputer.jpg","../assets/images/backcovers/okcomputer-back.jpg"]

const kida_images = ["../assets/images/frontcovers/kida.jpeg","../assets/images/backcovers/kida-back.jpg"]

const inrainbows_images = ["../assets/images/frontcovers/Inrainbowscover.jpg","../assets/images/backcovers/inrainbows-back.jpg"]

const whateverpeoplesay_images = ["../assets/images/frontcovers/whateverpeoplesayiamthatswhatimnot.jpeg","../assets/images/backcovers/whateverpeoplesayiam-back.jpg"]

const favouriteworstnightmare_images = ["../assets/images/frontcovers/favouriteworstnightmare.jpg","../assets/images/backcovers/favouriteworstnightmare-back.jpg"]

const am_images = ["../assets/images/frontcovers/am.jpg","../assets/images/backcovers/am-back.jpg"]

// function
function next(images, image) {
    img_index++;
    if (img_index >= images.length){
        img_index = 0;
    }
    image.src=images[img_index];
}