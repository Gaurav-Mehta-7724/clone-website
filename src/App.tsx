import { BrowserRouter, Route, Routes } from "react-router-dom";
import SiteLayout from "./layout/SiteLayout";
import HomePage from "./pages/HomePage";
import ContentPage from "./pages/ContentPage";
import UpiOnCreditPage from "./pages/UpiOnCreditPage";
import TapToPayPage from "./pages/TapToPayPage";
import GaragePage from "./pages/GaragePage";
import CardPage from "./pages/CardPage";
import PayAnyonePage from "./pages/PayAnyonePage";
import CredNotFoundPage from "./pages/CredNotFoundPage";
import MoneyPage from "./pages/MoneyPage";
import CashPlusPage from "./pages/CashPlusPage";
import LegalContentPage from "./pages/LegalContentPage";
import PrivacyPage from "./pages/PrivacyPage";
import CalculatorsPage from "./pages/CalculatorsPage";
import CustomerCarePage from "./pages/CustomerCarePage";
import { pageByPath, pages } from "./data/site";

const customPaths = new Set([
  "/upi-on-credit",
  "/tap",
  "/garage",
  "/card",
  "/pay-via-upi",
  "/mint",
  "/return-policy",
  "/money",
  "/cash-plus",
  "/about",
  "/security",
  "/terms",
  "/upi-faqs",
  "/equal-opportunity",
  "/investor-relations",
  "/transaction-and-user-verification-policy",
  "/legal/other-disclosures",
  "/privacy",
  "/calculators",
  "/customer-care",
]);

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/mint" element={<CredNotFoundPage />} />
        <Route path="/return-policy" element={<CredNotFoundPage />} />
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="/upi-on-credit" element={<UpiOnCreditPage />} />
          <Route path="/tap" element={<TapToPayPage />} />
          <Route path="/garage" element={<GaragePage />} />
          <Route path="/card" element={<CardPage />} />
          <Route path="/pay-via-upi" element={<PayAnyonePage />} />
          <Route path="/money" element={<MoneyPage />} />
          <Route path="/cash-plus" element={<CashPlusPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/calculators" element={<CalculatorsPage />} />
          <Route path="/customer-care" element={<CustomerCarePage />} />
          <Route
            path="/about"
            element={<LegalContentPage page={pageByPath["/about"]} />}
          />
          <Route
            path="/security"
            element={<LegalContentPage page={pageByPath["/security"]} />}
          />
          <Route
            path="/upi-faqs"
            element={<LegalContentPage page={pageByPath["/upi-faqs"]} />}
          />
          <Route
            path="/equal-opportunity"
            element={
              <LegalContentPage page={pageByPath["/equal-opportunity"]} />
            }
          />
          <Route
            path="/investor-relations"
            element={
              <LegalContentPage page={pageByPath["/investor-relations"]} />
            }
          />
          <Route
            path="/transaction-and-user-verification-policy"
            element={
              <LegalContentPage
                page={pageByPath["/transaction-and-user-verification-policy"]}
              />
            }
          />
          <Route
            path="/terms"
            element={<LegalContentPage page={pageByPath["/terms"]} dense />}
          />
          <Route
            path="/legal/other-disclosures"
            element={
              <LegalContentPage
                page={pageByPath["/legal/other-disclosures"]}
                dense
              />
            }
          />
          {pages
            .filter((page) => !customPaths.has(page.path))
            .map((page) => (
              <Route
                key={page.path}
                path={page.path}
                element={<ContentPage page={page} />}
              />
            ))}
          <Route path="*" element={<HomePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
