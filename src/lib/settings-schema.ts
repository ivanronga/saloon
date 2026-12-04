import { z } from "zod";

export const ANCHOR_MAX = 40;
export const anchorSchema = z.string().trim().max(ANCHOR_MAX);
