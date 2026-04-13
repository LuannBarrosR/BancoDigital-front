import React from 'react';
import logo from './logo.svg';
import styled from 'styled-components'
import { Layout } from './components/Layout/Layout';
import { Header } from './components/Header/Header';
import { Footer } from './components/Footer/Footer';
import { Login } from './services/login';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "./components/ui/card"


const Box = styled.div`
  background-color: red;
  width: 350px;
  margin-top: 20px;
`


function App() {
  return (
    <React.Fragment>
      <Header/>
      <Layout>
        <div className="flex justify-center items-center h-screen">
          <Card className="w-[350px] bg-[#0189f9] shadow-lg rounded-lg border-[#0189f9] justify-center mt-[20px] mb-[20px]">
            <CardHeader>
              <CardTitle className="text-xl font-bold">Login</CardTitle>
              <CardDescription className="text-gray-200">Entre com suas credenciais</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="flex flex-col gap-4">
                <input
                  type="email"
                  placeholder="Email"
                  id='emailInput'
                  className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                />
                <input
                  type="password"
                  placeholder="Senha"
                  id='passwordInput'
                  className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </form>
            </CardContent>
            <CardFooter>
              <button 
              onClick={Login}
              className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
                Entrar
              </button>
            </CardFooter>
          </Card>
        </div>
        <p>ola</p>
      </Layout>
      <Footer/>
    </React.Fragment>
  );
}

export default App;
