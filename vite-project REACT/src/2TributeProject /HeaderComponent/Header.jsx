//holds info about the header section of the Tribute Project
import {Description, Title} from "./About"; 
function Header() {
  return (
    <div className="mb-6 shadow-lg p-4 ">
      <Title />
      <Description />
    </div>
  );
}
export default Header;