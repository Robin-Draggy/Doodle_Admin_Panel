import { Fragment } from 'react'
import type { FC, JSX } from 'react'
import { Outlet } from 'react-router-dom'
import { CommonNavbar } from 'src/components/shared/navbar/CommonNavbar'

export const AuthLayout: FC = () : JSX.Element => {
  return (
    <Fragment>
        <CommonNavbar />
        <Outlet />
    </Fragment>
  )
}