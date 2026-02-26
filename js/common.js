function deyis(c){
    if(c === 'kredit'){
        document.getElementById('kredit-yeri').style.display = 'block'
        document.getElementById('avto-yeri').style.display = 'none'
        document.getElementById('ipoteka-yeri').style.display = 'none'
        document.getElementById('deposit-yeri').style.display = 'none'

    }
    else if (c === 'avto'){
        document.getElementById('kredit-yeri').style.display = 'none'
        document.getElementById('avto-yeri').style.display = 'block'
        document.getElementById('ipoteka-yeri').style.display = 'none'
        document.getElementById('deposit-yeri').style.display = 'none'
        
    }
    else if(c === 'ipoteka'){
        document.getElementById('kredit-yeri').style.display = 'none'
        document.getElementById('avto-yeri').style.display = 'none'
        document.getElementById('ipoteka-yeri').style.display = 'block'
        document.getElementById('deposit-yeri').style.display = 'none'
    }
    else{
        document.getElementById('kredit-yeri').style.display = 'none'
        document.getElementById('avto-yeri').style.display = 'none'
        document.getElementById('ipoteka-yeri').style.display = 'none'
        document.getElementById('deposit-yeri').style.display = 'block'
    }
}

   function deyis(tip, element) {
    
    document.querySelectorAll('.menu-btn').forEach(btn => {
        btn.classList.remove('secilmis-menu');
    });


    element.classList.add('secilmis-menu');


    const bolmeler = ['kredit-yeri', 'deposit-yeri', 'avto-yeri', 'ipoteka-yeri'];
    bolmeler.forEach(id => {
        const div = document.getElementById(id);
        if (div) {
            div.style.display = (id === tip + "-yeri") ? "block" : "none";
        }
    });
}
    
