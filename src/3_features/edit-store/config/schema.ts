import { z } from "zod";
import { STORE_CHANNEL, STORE_STATUS } from "@entities/store/config";

export const editStoreSchema = z.object({
  storeCondition: z.nativeEnum(STORE_STATUS, {
    message: "Статус обязательно для заполнения",
  }),
  channel: z.nativeEnum(STORE_CHANNEL, {
    message: "Канал обязательно для заполнения",
  }),
  district: z
    .string({ message: "Район обязательно для заполнения" })
    .trim()
    .min(1, { message: "Район обязательно для заполнения" }),
  store: z
    .string({ message: "Название магазина обязательно для заполнения" })
    .trim()
    .min(1, { message: "Название магазина обязательно для заполнения" }),
  emailStore: z
    .string({ message: "Почта обязательно для заполнения" })
    .trim()
    .min(1, { message: "Почта обязательно для заполнения" }),
  phoneStore: z
    .string({ message: "Телефон обязательно для заполнения" })
    .trim()
    .min(1, { message: "Телефон обязательно для заполнения" }),
  openingHours: z
    .string({ message: "Часы работы обязательно для заполнения" })
    .trim()
    .min(1, { message: "Часы работы обязательно для заполнения" }),
  operatingMode: z
    .string({ message: "Режим работы обязательно для заполнения" })
    .trim()
    .min(1, { message: "Режим работы обязательно для заполнения" }),
});
