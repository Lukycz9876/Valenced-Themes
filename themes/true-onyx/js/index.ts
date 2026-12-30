/**
 * True Onyx. Pushes Discord's Onyx to true black with deeper, darker surfaces.
 * Made with the Valenced theme studio. Goes in the plugin template's `themes/` folder next to manifest.json.
 * Ash, Dark, Light are left out and keep Discord's colours.
 */

/// <reference types="@valenced/themes-api" />

import type { ThemeColors } from '@valenced/themes-api/types'

// @studio-appearance {}


const colors: ThemeColors = {
	semantic: {
		midnight: {
			ANDROID_NAVIGATION_BAR_BACKGROUND: '#000000',
			ANDROID_NAVIGATION_SCRIM_BACKGROUND: '#00000080', // colours the navigation strip while the picker is open
			BACKGROUND_BASE_LOWER: '#000000', // colours the fades behind the server profile bar and...
			BACKGROUND_CODE: '#97979f15', // colours inline code and fenced-code backgrounds
			BACKGROUND_MOD_NORMAL: '#97979f15', // colours the Boost Goal pill background
			BACKGROUND_MOD_STRONG: '#97979f15', // fills lower-priority mention count pills and the...
			BACKGROUND_MOD_SUBTLE: '#97979f15', // colours the highlighted context-menu action
			BACKGROUND_SURFACE_HIGH: '#000000', // fills raised cards and the ring around the unread Pinned...
			BACKGROUND_SURFACE_HIGHEST: '#000000', // colours the default toast surface
			CARD_MUTED_BG: '#97979f15', // colours grouped Settings and action-sheet rows, and...
			CARD_SECONDARY_BACKGROUND_DEFAULT: '#97979f15', // colours the surface of a native secondary Card
			CARD_SECONDARY_BG: '#000000',
			CONTROL_SECONDARY_BACKGROUND_DEFAULT: '#97979f15', // colours the fill of secondary and tertiary buttons
			EMBED_BACKGROUND: '#97979f15', // colours V2 container backgrounds
			EMBED_BACKGROUND_ALTERNATE: '#97979f15',
			CHANNEL_BACKGROUND_DEFAULT: '#000000', // colours the message-list background
			CHAT_BANNER_BG: '#000000', // colours the add-channel banner surface
			INPUT_BACKGROUND_DEFAULT: '#00000000', // fills the Settings search field, password inputs, and...
			INTERACTIVE_BACKGROUND_ACTIVE: '#97979f15', // colours the selected emoji-category highlight
			INTERACTIVE_BACKGROUND_SELECTED: '#97979f15',
			MOBILE_ACTIONSHEET_BACKGROUND: '#000000', // colours the Settings hub, Password page header, channel...
			MOBILE_ACTIONSHEET_GRADIENT_BACKGROUND_DEFAULT: '#000000', // colours the native message action sheet background
			MOBILE_ALERT_BACKGROUND_DEFAULT: '#000000', // colours the native alert dialog surface
			MOBILE_COACHMARK_BACKGROUND_DEFAULT: '#000000',
			MOBILE_COMMAND_CATEGORIES_BACKGROUND: '#000000', // colours the command picker category bar
			MOBILE_CHANNEL_ITEM_BACKGROUND_SELECTED: '#97979f27',
			MOBILE_EMBED_BACKGROUND_DEFAULT: '#97979f15',
			MOBILE_EMOJI_BUTTON_BACKGROUND: '#97979f15', // colours the quick-reaction button backgrounds
			MOBILE_EXPRESSION_PICKER_BACKGROUND_DEFAULT: '#000000', // colours the expression-picker surface behind the emoji grid
			MOBILE_FLOATING_ACCESSORY_BACKGROUND: '#000000', // colours the command suggestion panel background
			MOBILE_FLOATINGBAR_BACKGROUND: '#000000', // colours the floating profile-bar surface
			MOBILE_FLOATINGBAR_BACKGROUND_HIGHER: '#0c0c0d',
			MOBILE_FLOATINGBAR_BACKGROUND_NAMEPLATE: '#000000', // colours the profile bar backing when a nameplate is active
			MOBILE_GUILDBAR_ICON_BACKGROUND_DEFAULT: '#97979f15', // colours unselected server tiles in the rail
			MOBILE_CHATINPUT_BACKGROUND_ACTIVE: '#000000', // colours the focused message composer background
			MOBILE_CHATINPUT_BACKGROUND_DEFAULT: '#000000', // colours the message-composer surface
			MOBILE_CHATINPUT_BORDER_ACTIVE: '#97979f29', // colours the outline of the focused message composer
			MOBILE_CHATINPUT_BORDER_DEFAULT: '#97979f29', // colours the thin outline around the composer
			MOBILE_KEYBOARD_PANEL_BACKGROUND: '#000000',
			MOBILE_SEGMENTED_CONTROL_BACKGROUND: '#97979f15', // colours the background behind the Family Centre tabs
			MOBILE_SEGMENTED_CONTROL_INDICATOR_BACKGROUND: '#97979f15', // colours the selected tab indicator in Family Centre
			MOBILE_THREAD_EMBED_BACKGROUND: '#000000',
			MOBILE_TOAST_BACKGROUND_DEFAULT: '#97979f15', // colours the native New channel badge surface
			MOBILE_VOICE_MESSAGE_RECORDING_LOCK_BACKGROUND_DEFAULT: '#000000',
			MODAL_BACKGROUND: '#000000',
			MODAL_FOOTER_BACKGROUND: '#000000',
			REACTION_BACKGROUND_DEFAULT: '#97979f15', // colours the unselected forum reaction fill
			REACTION_BORDER_DEFAULT: '#97979f29', // colours the unselected forum reaction border
		},
	},
	raw: {
	PRIMARY_700: '#000000',
	PRIMARY_630: '#000000',
	PRIMARY_660: '#000000',
	},
}

export default plugin({
	// Registering in preInit means a picked theme is ready before Discord draws anything
	preInit({ themes }) {
		themes.registerGroup('lukycz-themes', {
			name: "Luky_cz Themes",
		})

		themes.registerTheme('lukycz-themes', 'true-onyx', {
			name: "True Onyx",
			description: "Pushes Discord's Onyx to true black with deeper, darker surfaces.",
			getColors: () => colors,
		})
	},
})
