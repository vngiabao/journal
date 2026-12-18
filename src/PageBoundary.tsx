import {Component,type ReactNode} from 'react';

// If one page fails to draw, the rest of Reboot stays: the sidebar, your data and the other pages. The page shows one
// plain sentence and a way back, never a blank screen (critique, Dec 18). Nothing is lost; data lives in storage.
export class PageBoundary extends Component<{children:ReactNode;page:string},{failed:boolean}>{
 state={failed:false};
 static getDerivedStateFromError(){return {failed:true};}
 componentDidUpdate(prev:{page:string}){if(prev.page!==this.props.page&&this.state.failed)this.setState({failed:false});}
 render(){
  if(!this.state.failed)return this.props.children;
  return <section className="page-error" role="alert"><h1>This page didn’t open.</h1><p>Your records are safe. Reload to try again, or open another page.</p>
   <button type="button" className="button" onClick={()=>location.reload()}>Reload</button></section>;
 }
}
