import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import Highlight from './githubUsers';

//react component;function
//rules for creating a component
//1.component name should start with a capital letter
//2.component should return a single element
//3.component name should be same as file name
//4.if ypu want to return multiple elements,wrap them inside a div or React.Fragment

/*function AboutMe() {
  return (
    <>
      <div>Hello, I am learning React.js</div>
      <div>I am maria</div>
    </>
  );
}*/
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Highlight />
  </StrictMode>,
)
