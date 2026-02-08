
const age_par_an = document.querySelector(".age")
let annee_actuelle = new Date().getFullYear()

function calcul_age(){
    let age = annee_actuelle - 2011

    age_par_an.textContent = age
    // console.log(age)
}

calcul_age()


console.log("hello");
