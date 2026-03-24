import { Items } from './items';
import { type Pokemon } from '../sim/pokemon';

/**
 * @underground - Add bag items
 *
 * A map of bag items and their functions.
 */
export const bagItems = new Map<
	string,
	(battle: Battle, pokemon: Pokemon, moveName?: string) => void
>([
			['revive', (battle, pokemon) => pokemon.revive(pokemon.maxhp / 2)],
			['maxrevive', (battle, pokemon) => pokemon.revive()],
			[
				'fullrestore',
				(battle, pokemon) => {
					pokemon.heal(pokemon.maxhp);
					pokemon.cureStatus();
				},
			],
			['hyperpotion', (battle, pokemon) => pokemon.heal(120)],
			['maxpotion', (battle, pokemon) => pokemon.heal(pokemon.maxhp)],
			['potion', (battle, pokemon) => pokemon.heal(20)],
			['superpotion', (battle, pokemon) => pokemon.heal(60)],
			['moomoomilk', (battle, pokemon) => pokemon.heal(100)],
			['lemonade', (battle, pokemon) => pokemon.heal(70)],
			['ragecandybar', (battle, pokemon) => pokemon.heal(20)],
			['freshwater', (battle, pokemon) => pokemon.heal(30)],
			[
				'aguavberry',
				(battle, pokemon) => {
                    if (typeof Items.aguavberry.onEat === 'function') {
                        Items.aguavberry.onEat.call(battle, pokemon)
                    }
                },
			],
			[
				'aspearberry',
				(battle, pokemon) => {
                    if (typeof Items.aspearberry.onEat === 'function') {
                        Items.aspearberry.onEat.call(battle, pokemon)
                    }
                },
			],
			[
				'cheriberry',
				(battle, pokemon) => {
                    if (typeof Items.cheriberry.onEat === 'function') {
                        Items.cheriberry.onEat.call(battle, pokemon)
                    }
                },
			],
			[
				'chestoberry',
				(battle, pokemon) => {
                    if (typeof Items.chestoberry.onEat === 'function') {
                        Items.chestoberry.onEat.call(battle, pokemon)
                    }
                },
			],
			[
				'figyberry',
				(battle, pokemon) => {
                    if (typeof Items.figyberry.onEat === 'function') {
                        Items.figyberry.onEat.call(battle, pokemon)
                    }
                },
			],
			[
				'iapapaberry',
				(battle, pokemon) => {
                    if (typeof Items.iapapaberry.onEat === 'function') {
                        Items.iapapaberry.onEat.call(battle, pokemon)
                    }
                },
			],
			[
				'leppaberry',
				(battle, pokemon, moveName) => {
					const moveSlot = pokemon.moveSlots.find(move => move.id === moveName);
					if (!moveSlot) return;
					moveSlot.pp += 10;
					if (moveSlot.pp > moveSlot.maxpp) moveSlot.pp = moveSlot.maxpp;
					battle.add(
						'-activate',
						pokemon,
						'item: Leppa Berry',
						moveSlot.move,
						'[consumed]'
					);
				},
			],
			[
				'lumberry',
				(battle, pokemon) => {
                    if (typeof Items.lumberry.onEat === 'function') {
                        Items.lumberry.onEat.call(battle, pokemon)
                    }
                },
			],
			[
				'magoberry',
				(battle, pokemon) => {
                    if (typeof Items.magoberry.onEat === 'function') {
                        Items.magoberry.onEat.call(battle, pokemon)
                    }
                },
			],
			['nanabberry', (battle, pokemon) => { }], // Makes wild Pokémon move less.
			[
				'oranberry',
				(battle, pokemon) => {
                    if (typeof Items.oranberry.onEat === 'function') {
                        Items.oranberry.onEat.call(battle, pokemon)
                    }
                },
			],
			[
				'pechaberry',
				(battle, pokemon) => {
                    if (typeof Items.pechaberry.onEat === 'function') {
                        Items.pechaberry.onEat.call(battle, pokemon)
                    }
                },
			],
			[
				'persimberry',
				(battle, pokemon) => {
                    if (typeof Items.persimberry.onEat === 'function') {
                        Items.persimberry.onEat.call(battle, pokemon)
                    }
                },
			],
			[
				'rawstberry',
				(battle, pokemon) => {
                    if (typeof Items.rawstberry.onEat === 'function') {
                        Items.rawstberry.onEat.call(battle, pokemon)
                    }
                },
			],
			['razzberry', pokemon => { }], // Makes wild Pokémon easier to capture.
			[
				'sitrusberry',
				(battle, pokemon) => {
                    if (typeof Items.sitrusberry.onEat === 'function') {
                        Items.sitrusberry.onEat.call(battle, pokemon)
                    }
                },
			],
			[
				'wikiberry',
				(battle, pokemon) => {
                    if (typeof Items.wikiberry.onEat === 'function') {
                        Items.wikiberry.onEat.call(battle, pokemon)
                    }
                },
			],
		]);
