// Lets a player wear more than one spellstone, as long as they are different items.
// Delete this file and kubejs/data/curios/curios/slots/spellstone.json to undo.
const $SpellstoneItem = Java.loadClass('auviotre.enigmatic.legacy.contents.item.generic.SpellstoneItem')
const $EnigmaticHandler = Java.loadClass('auviotre.enigmatic.legacy.handlers.EnigmaticHandler')
const $CuriosApi = Java.loadClass('top.theillusivec4.curios.api.CuriosApi')
const $TriState = Java.loadClass('net.neoforged.neoforge.common.util.TriState')

NativeEvents.onEvent('top.theillusivec4.curios.api.event.CurioCanEquipEvent', event => {
  const slot = event.getSlotContext()
  const stack = event.getStack()
  if (slot.identifier() != 'spellstone') return
  if (!(stack.getItem() instanceof $SpellstoneItem)) return
  if (!$CuriosApi.isStackValid(slot, stack)) return
  if ($EnigmaticHandler.hasCurio(slot.entity(), stack.getItem())) return
  event.setEquipResult($TriState.TRUE)
})
