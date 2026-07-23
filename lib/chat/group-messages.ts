import { Message } from "@/types/message";

const FIVE_MINUTES = 5 * 60 * 1000;

export function groupMessages(messages: Message[]) {
  const groups: Message[][] = [];

  for (const message of messages) {
    const lastGroup = groups.at(-1);

    if (!lastGroup) {
      groups.push([message]);
      continue;
    }

    const previous = lastGroup.at(-1)!;

    const sameSender =
      previous.senderId === message.senderId;

    const withinFiveMinutes =
      new Date(message.createdAt).getTime() -
        new Date(previous.createdAt).getTime() <
      FIVE_MINUTES;

    if (sameSender && withinFiveMinutes) {
      lastGroup.push(message);
    } else {
      groups.push([message]);
    }
  }

  return groups;
}