var img_index = 0

// image arrays for index.html
const index_whatsthestorymorningglory_images = ["assets/images/frontcovers/whatsthestorymorningglory.jpg", "assets/images/backcovers/whatsthestorymorningglory-back.jpg"]

const index_definitelymaybe_images = ["assets/images/frontcovers/definitelymaybe.jpg","assets/images/backcovers/definitelymaybe-back.jpg"]

const index_beherenow_images = ["assets/images/frontcovers/beherenow.jpg", "assets/images/backcovers/beherenow-back.jpg"]

const index_themasterplan_images = ["assets/images/frontcovers/themasterplan.jpg","assets/images/backcovers/themasterplan-back.jpg"]

const index_standingontheshoulderofgiants_images = ["assets/images/frontcovers/standingontheshoulderofgiants.jpg", "assets/images/backcovers/standingontheshoulderofgiants-back.jpg"]

// image arrays for pages
const whatsthestorymorningglory_images = ["../assets/images/frontcovers/whatsthestorymorningglory.jpg", "../assets/images/backcovers/whatsthestorymorningglory-back.jpg"]

const definitelymaybe_images = ["../assets/images/frontcovers/definitelymaybe.jpg","../assets/images/backcovers/definitelymaybe-back.jpg"]

const beherenow_images = ["../assets/images/frontcovers/beherenow.jpg", "../assets/images/backcovers/beherenow-back.jpg"]

const themasterplan_images = ["../assets/images/frontcovers/themasterplan.jpg","../assets/images/backcovers/themasterplan-back.jpg"]

const standingontheshoulderofgiants_images = ["../assets/images/frontcovers/standingontheshoulderofgiants.jpg", "../assets/images/backcovers/standingontheshoulderofgiants-back.jpg"]

// function
function next(images, image) {
    img_index++;
    if (img_index >= images.length){
        img_index = 0;
    }
    image.src=images[img_index];
}