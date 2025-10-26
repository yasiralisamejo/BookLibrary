Promise1.then((successMessage) =>{
    console.log(successMessage);
    console.log("Promise is resolved");
}).catch((err) => {
    console.log(err);
    console.log("Promise is rejected");
}).finally(() => {
    console.log("Finally");
});
