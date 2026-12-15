import type { Access } from "payload";

export const staffOnly: Access = ({ req }) => Boolean(req.user);
export const adminOnly: Access = ({ req }) => req.user?.role === "admin";
export const publishedOrStaff: Access = ({ req }) =>
  req.user ? true : { published: { equals: true } };
