// import{ Request, Response } from "express";
// import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
// import { getTopArtists, getTopSongs, getTopGenres } from "../controllers/spotifyController";

// import * as spotifyApiRequest from "../utils/spotifyApiRequest";
// import * as getQueryParams from "../utils/getQueryParams";
// import * as handleError from "../utils/handleError"

// describe("getTopArtists controller", () => {
//     const mockSpotifyApiRequest = vi.spyOn(spotifyApiRequest, "spotifyApiRequest");
//     const mockGetQueryParams = vi.spyOn(getQueryParams, "getQueryParams");
//     const mockHandleError = vi.spyOn(handleError, "handleError")

//     beforeEach(() => {
//         vi.clearAllMocks();
//     });

//     it("get top artists from Spotify profile" , async () => {

//         const req = {
//             query: {
//                 time_range: "test",
//                 limit: "10"
//             }
//         } as Request;

//         const res = {
           
//         } as unknown as Response;

// await getTopArtists(req, res)

//     })
// })