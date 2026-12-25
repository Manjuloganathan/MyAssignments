class browser {
  a = "BrowserName";
  b = "BrowserVersion";

  openURL() {
    console.log("From browser class open URL");
  }

  closeBrowser() {
    console.log("From browser class close");
  }

  navigateBack() {
    console.log("From browser class navigate back");
  }
}
class chrome extends browser{
openIncognito()
{
    console.log(" open from the subclass chrome openinco")
}
clearCache()
{
    console.log("open from the subclass chrome clearcahe")
}
openURL(){

console.log("open from the subclass chrome open")
}
}
class edge extends browser{

takesnap()
{
    console.log(" open from the subclass edge sanp")

}
clearCookies()
{
   console.log("open for the subclass edge clear cookings")
}
navigateBack()
{
    //console.log("open for the subclass edge navigateback")
    super.navigateBack()
}
}
let a =new chrome();
a.clearCache() 
a.navigateBack()
a.openURL
let b=new edge();
b.openURL()
b.takesnap()


