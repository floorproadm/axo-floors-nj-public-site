/**
 * /vinyl-plank-flooring is temporarily hidden at the owner's request.
 * The URL answers 404 (no redirect, so nothing is handed to another page)
 * and tells crawlers not to index it. The page source stays in the repo so
 * the owner can resume work on it later.
 */
import { notFoundResponse } from "./not-found-response";

export const vinylPageHidden = notFoundResponse;
