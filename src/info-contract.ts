import { Instruction as InstructionEvent } from "../generated/InfoContract/InfoContract"
import { Instruction } from "../generated/schema"

export function handleInstruction(event: InstructionEvent): void {
  let entity = new Instruction(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity.name = event.params.name
  entity.age = event.params.age

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}
