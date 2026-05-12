// let a = {
//     name : "ram",
//     language : "js"
// }
// console.log(a)

// class Rail {
//     submit(){
//         console.log("submit")
//     }
//     cancel(){
//         console.log("cancelled")
//     }
// }
// let a = new Rail()
// let b = new Rail()

// a.submit();
// b.cancel();


// class animal{
//     constructor (name,color){
//         this.name = name;
//         this.color = color;

//     }
//     run(){
//         console.log(this.name + " is running")
//     }
//     shout(){
//         console.log(this.name + " is shouting")
//     }
// }
// let a = new animal("ram","red")
// let b = new animal("bnu","hite")
// a.run();
// b.shout();

// class employee{
//     login(){
//         console.log("Employee has log in")
//     }
//     logout(){
//         console.log("Employee haslog out")
//     }
//     requestleaves(leaves){
//         console.log(`Employee has requested :- ${leaves} leaves`)
//     }
// }
// class programmer extends employee{
//     requestcoffe(x){
//         console.log(`Employee has requested :- ${x} coffes`)
//     }
// }
// // let e = new employee()
// let e = new programmer()
// e.login()
// e.requestleaves(5)
// e.requestcoffe(5)