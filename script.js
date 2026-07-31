const text = `

My Dearest Kanchan,

Every day with you is my favorite day.

Your smile brightens my darkest moments.

Thank you for loving me,
believing in me,
and being the most beautiful part of my life.

Happy Girlfriends Day ❤️

I Love You Forever.

— Kanka ❤️

`;

let i = 0;

function type(){

if(i < text.length){

document.getElementById("typing").innerHTML += text.charAt(i);

i++;

setTimeout(type,40);

}

}

type();