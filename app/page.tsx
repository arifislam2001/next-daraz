
import Banner from "./components/Home/Banner";
import Catagory from "./components/Home/Category";
import FeatureProduct from "./components/Home/FeatureProduct";
import MegaMenu from "./components/Home/MegaMenu";
import Payment from "./components/Home/Payment";
import ShowMore from "./components/Home/ShowMore";
import SmartPhones from "./components/Home/SmartPhones";

export default function Home() {
  return (
    <div>
      <MegaMenu />
      <Banner/>
      <Catagory/>
      <SmartPhones/>
      <FeatureProduct/>
      <ShowMore/>
      <Payment/>
    </div>
  );
}