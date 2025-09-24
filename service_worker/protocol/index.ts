import { defineExtensionMessaging } from "@webext-core/messaging";
import { ProtocolMap } from "./types";

export const { sendMessage, onMessage } =
  defineExtensionMessaging<ProtocolMap>();
