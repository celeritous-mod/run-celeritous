(()=>{let a=document.createElement('style');a.textContent = `
#editor-r {
  display:flex;
  width:480px;
  height:100%;
  flex-direction:column;
  padding-top:6px;
  padding-right:2px;
}
#stage {
  height:400px;
}
#stage-header{
  height:32px;
  padding-bottom:6px;
  display:flex;
}
#stage-header-l img{
  height:20px;
  padding:6px;
}
#stage-canvas{
  background-color:#ffffff;
  width:480px;
  height:360px;
  border-radius:8px;
  border: 1px solid #00000026;
  position: relative;
  top: -2px;
  left: -2px;
}

`;document.head.appendChild(a);})();
pwt.load_n++
