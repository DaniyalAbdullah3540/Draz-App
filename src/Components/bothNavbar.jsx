import TopNavbar from "./topNavbar";
import MainNavbar from "./mainNavbar";

const Navbar = ({ onSearch }) => {
  return (
    <>
      <TopNavbar />
      <MainNavbar onSearch={onSearch} />
    </>
  );
};

export default Navbar;
