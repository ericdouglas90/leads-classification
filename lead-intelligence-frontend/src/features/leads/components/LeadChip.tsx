import { LeadIntention, LeadStatus, LeadTemperature } from "../types";
import { statusChipClass, temperatureChipClass } from "../utils/ui";

type LeadChipProps =
  | { kind: "temperature"; value: LeadTemperature }
  | { kind: "status"; value: LeadStatus }
  | { kind: "intention"; value: LeadIntention };

export function LeadChip(props: LeadChipProps) {
  if (props.kind === "temperature") {
    return <span className={temperatureChipClass(props.value)}>{props.value}</span>;
  }

  if (props.kind === "status") {
    return <span className={statusChipClass(props.value)}>{props.value}</span>;
  }

  return <span className="chip chip-default">{props.value}</span>;
}