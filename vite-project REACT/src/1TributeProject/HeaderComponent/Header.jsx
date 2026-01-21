//holds info about the header section of the Tribute Project
import Description from "./Description";
import Title from "./Title";
function Header() {
  return (
    <div className="mb-6 shadow-lg p-4 ">
      <Title />
      <Description />
    </div>
  );
}
export default Header;