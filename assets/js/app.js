const cl = console.log;
const spinner = document.getElementById('spinner');

function snackBar(msg,icon){
    Swal.fire({
        title: msg,
        icon : icon,
        timer : 3000
    })
}

function hrCall(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let success = Math.random() > 0.5;
            if(success){
                let res = `Candidate shortlisted for 1st round!!!`
                resolve(res);
            }else{
                let err = `Looking for another candidate!!!`
                reject(err);
            }
        }, 900)
    })
}

function firstTech(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let success = Math.random() > 0.5;
            if(success){
                let res = `Candidate shortlisted for 2nd round!!!`
                resolve(res);
            }else{
                let err = `Candidate is not good in basics!!!`
                reject(err);
            }
        }, 800)
    })
}

function secondRound(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let success = Math.random() > 0.5 ? true : false;
            if(success){
                let res = `Candidate is  shortlisted for Final round!!!`
                resolve(res);
            }else{
                let err = `Candidate is not able to explain code !!!`
                reject(err);
            }
        }, 500)
    })
}

function finalRound(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let success = Math.random() > 0.5 ? true : false;
            if(success){
                let res = `Candidate is  selected for the job!!!`
                resolve(res);
            }else{
                let err = `Candidate is not suitable for the given profile !!!`
                reject(err);
            }
        }, 400)
    })
}

async function interview(){
    // spinner start
    spinner.classList.remove('d-none');
    try{
        let res1 = await hrCall();
        cl(res1)
        let res2 = await firstTech();
        cl(res2)
        let res3 = await secondRound()
        cl(res3)
        let res4 = await finalRound()
        snackBar(res4, 'success')
    }
    catch(err){
        cl(err)
        snackBar(err, 'error')
    }
    finally{
        // spinner hide
        spinner.classList.add('d-none');
    }
}

interview();