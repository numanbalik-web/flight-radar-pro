import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../utils/api";

const params = {
  bl_lat: "34.647976",
  bl_lng: "23.021057",
  tr_lat: "43.031352",
  tr_lng: "47.307876",
  limit: "300",
  speed: "10,999999",
  altitude: "10,99999999",
};

export const getFlights = createAsyncThunk("flight/getFlights", async () => {
  const res = await api.get("/flights/list-in-boundary", { params });

  const formatted = res.data.aircraft.map((i) => ({
    id: i[0],
    callsign: i[1],
    lat: i[2],
    lon: i[3],
    track: i[4],
    alt: i[5],
    speed: i[6],
  }));

  return formatted;
});

export const getDetail = createAsyncThunk("detail/getDetail", async (id) => {
  const res = await api.get("/flights/detail", {
    params: { flight: id },
  });

  return res.data;
});
