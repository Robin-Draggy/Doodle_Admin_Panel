import type { FC, JSX } from 'react'
import { appRoutes } from './routes'
import { useRoutes } from 'react-router-dom'

const App: FC = (): JSX.Element => {
  const routes = useRoutes([...appRoutes()]);
  return (
    <div className="bg-light dark:bg-dark min-h-screen">
      {routes}
    </div>
  )
}

export default App