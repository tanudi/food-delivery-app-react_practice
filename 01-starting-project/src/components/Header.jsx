import { useContext } from "react";
import logoImg from "../assets/logo.jpg";
import Button from "./UI/Button";
import CartContext from "../store/CartContext";
import UserProgressContext from "../store/UserProgressContext";

export default function Header() {
  const cartContext = useContext(CartContext);
  const userProgress = useContext(UserProgressContext);
  const totalCartItems = cartContext.items.reduce((totalNumbers, item) => {
    return totalNumbers + item.quantity;
  }, 0);

  function handleShowCart() {
    userProgress.showCart();
  }
  return (
    <header id="main-header">
      <div id="title">
        <img src={logoImg} alt="ReactFood logo" />
        <h1>ReactFood</h1>
      </div>
      <nav>
        <Button textOnly onClick={handleShowCart}>
          Cart ({totalCartItems})
        </Button>
      </nav>
    </header>
  );
}
