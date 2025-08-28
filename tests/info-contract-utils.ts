import { newMockEvent } from "matchstick-as"
import { ethereum, BigInt } from "@graphprotocol/graph-ts"
import { Instruction } from "../generated/InfoContract/InfoContract"

export function createInstructionEvent(name: string, age: BigInt): Instruction {
  let instructionEvent = changetype<Instruction>(newMockEvent())

  instructionEvent.parameters = new Array()

  instructionEvent.parameters.push(
    new ethereum.EventParam("name", ethereum.Value.fromString(name))
  )
  instructionEvent.parameters.push(
    new ethereum.EventParam("age", ethereum.Value.fromUnsignedBigInt(age))
  )

  return instructionEvent
}
