import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout.tsx";
import { CartProvider } from "./context/CartContext.tsx";
import { AboutPage } from "./pages/AboutPage.tsx";
import { CartPage } from "./pages/CartPage.tsx";
import { CheckoutPage } from "./pages/CheckoutPage.tsx";
import { ContactPage } from "./pages/ContactPage.tsx";
import { FoodDetailsPage } from "./pages/FoodDetailsPage.tsx";
import { GalleryPage } from "./pages/GalleryPage.tsx";
import { HomePage } from "./pages/HomePage.tsx";
import { MenuPage } from "./pages/MenuPage.tsx";
import { NotFoundPage } from "./pages/NotFoundPage.tsx";

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/menu/:id" element={<FoodDetailsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/home" element={<Navigate to="/" replace />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}
