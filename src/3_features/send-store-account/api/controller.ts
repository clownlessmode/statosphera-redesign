import { useMutation, useQueryClient } from "@tanstack/react-query";

import { ApiError } from "@shared/api/types";
import { SendStoreAccountService } from "./service";
import { AxiosError } from "axios";

export const useSendStoreAccountController = () => {
  const queryClient = useQueryClient();

  return useMutation<unknown, AxiosError<ApiError>, number>({
    mutationFn: (id) => SendStoreAccountService.sendStoreAccount(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["stores"] });
      queryClient.invalidateQueries({ queryKey: ["store"] });
    },
    onError: (error) => {
      if (error.response?.data) {
        return `Произошла ошибка: ${error.response?.data?.message}`;
      }
      return "Произошла ошибка при отправке данных аккаунта на почту";
    },
  });
};
