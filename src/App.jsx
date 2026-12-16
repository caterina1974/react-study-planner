import {
  BrowserRouter,
  Routes,
  Route,
} from 'react-router-dom'

import Layout from './components/Layout'

import Home from './pages/Home'
import ItemList from './pages/ItemList'
import ItemDetail from './pages/ItemDetail'
import ItemNew from './pages/ItemNew'
import ItemEdit from './pages/ItemEdit'
import About from './pages/About'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Layout
              siteName="My Study Planner"
              developer="신미진 카타리나"
              githubUrl="https://github.com/caterina1974/react-study-planner"
            />
          }
        >
          <Route index element={<Home />} />

          <Route
            path="items"
            element={<ItemList />}
          />

          <Route
            path="items/new"
            element={<ItemNew />}
          />

          <Route
            path="items/:id"
            element={<ItemDetail />}
          />

          <Route
            path="items/:id/edit"
            element={<ItemEdit />}
          />

          <Route
            path="about"
            element={<About />}
          />

          <Route
            path="*"
            element={<NotFound />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}