import { Mail } from "lucide-react";

import { Button } from "@shared/ui/button";
import { Store } from "@entities/store/config";

import { useSendStoreAccountController } from "../api/controller";
import { toast } from "sonner";

interface SendStoreAccountProps {
  store: Store;
}

export const SendStoreAccount = ({ store }: SendStoreAccountProps) => {
  const { mutate: sendStoreAccount, isPending } =
    useSendStoreAccountController();

  const handleSendStoreAccount = () => {
    sendStoreAccount(store.idStore, {
      onSuccess: () => {
        toast.success("Данные аккаунта магазина отправлены на почту");
      },
      onError: (error) => {
        toast.error(
          error.response?.data?.message ||
            "Ошибка при отправке данных аккаунта магазина на почту",
        );
      },
    });
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      disabled={isPending}
      onClick={handleSendStoreAccount}
    >
      <Mail className="size-4" />
    </Button>
  );
};
