import {
    world,
    system,
    Player,
    CommandPermissionLevel,
    CustomCommandStatus,
} from "@minecraft/server";

const messages = [
    "§c[SERVER]: §fWelcome to §6Fire Pocket Edition§f! Share the server with your friends so you're never alone on FirePE!",
    "§c[SERVER]: §fJoin us using §efirepe.progamer.me §fon the default port!",
    "§c[SERVER]: §fEnjoying FirePE? Invite a friend and grow the community!"
];

let last = -1;

system.runInterval(() => {
    if (world.getAllPlayers().length === 0) return;

    let i;
    do {
        i = Math.floor(Math.random() * messages.length);
    } while (i === last && messages.length > 1);

    last = i;
    world.sendMessage(messages[i]);
}, 20 * 60 * 3);

system.beforeEvents.startup.subscribe(({ customCommandRegistry }) => {

    customCommandRegistry.registerEnum("firepe:spawn");
    
    customCommandRegistry.registerCommand(
        {
            name: "firepe:spawn",
            description: "Teleport to spawn.",
            permissionLevel: CommandPermissionLevel.Any,
            cheatsRequired: false,
        },
        (origin) => {
            const source = origin.initiator ?? origin.sourceEntity;

            if (!(source instanceof Player)) {
                return {
                    status: CustomCommandStatus.Failure,
                    message: "Only players can use this command.",
                };
            }

            system.run(() => {
                source.teleport(
                    { x: 540, y: 67, z: -101 },
                    { dimension: world.getDimension("overworld") }
                );
            });

            return {
                status: CustomCommandStatus.Success,
                message: "Teleporting to spawn...",
            };
        }
    );
});
