import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { ListingsProvider } from "./context/ListingsContext";
import { Account } from "./pages/Account";
import { Dashboard } from "./pages/Dashboard";
import { ItemDetail } from "./pages/ItemDetail";
import { Messages } from "./pages/Messages";
import { MyListings } from "./pages/MyListings";
import { SellForm } from "./pages/SellForm";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 2,
      retry: 1,
    },
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ListingsProvider>
        <BrowserRouter>
          <Routes>
            <Route
              path="/"
              element={
                <Layout>
                  <Dashboard />
                </Layout>
              }
            />
            <Route
              path="/item/:id"
              element={
                <Layout>
                  <ItemDetail />
                </Layout>
              }
            />
            <Route
              path="/sell"
              element={
                <Layout>
                  <SellForm />
                </Layout>
              }
            />
            <Route
              path="/messages"
              element={
                <Layout>
                  <Messages />
                </Layout>
              }
            />
            <Route
              path="/my-listings"
              element={
                <Layout>
                  <MyListings />
                </Layout>
              }
            />
            <Route
              path="/account"
              element={
                <Layout>
                  <Account />
                </Layout>
              }
            />
            <Route
              path="*"
              element={
                <Layout>
                  <Dashboard />
                </Layout>
              }
            />
          </Routes>
        </BrowserRouter>
      </ListingsProvider>
    </QueryClientProvider>
  );
}
