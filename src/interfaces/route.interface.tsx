import type { ReactNode } from "react";
import type { IconType } from "react-icons";

export interface IRouteMeta {
  title: string;
  icon?: IconType;
  sidebar?: boolean;
  order?: number;
  badge?: string | number;
  hideBreadcrumb?: boolean;
  permissions?: string[];
  pageTitle?: string;
}

export interface IRoute {
  path: string;
  element?: ReactNode;
  meta: IRouteMeta;
  children?: IRoute[];
}