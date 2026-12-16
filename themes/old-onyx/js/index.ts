/**
 * Old Midnight. Brings back the old midnight theme before Discord refreshed.
 * Light is left out and keeps Discord's colours.
 */

/// <reference types="@valenced/themes-api" />

import type { ThemeColors } from '@valenced/themes-api/types'

// @studio-appearance {}


const colors: ThemeColors = {
	semantic: {
		dark: {
			ACTIVITY_TIMEBAR_PROGRESS_BACKGROUND: '#e4e5e8',
			ANDROID_NAVIGATION_BAR_BACKGROUND: '#0f1014',
			ANDROID_NAVIGATION_SCRIM_BACKGROUND: '#0f101480', // colours the navigation strip while the picker is open
			APP_FRAME_BORDER: '#6c6f7c3d', // outlines the server panel
			APP_MESSAGE_EMBED_SECONDARY_TEXT: '#ffffffb3',
			BACKGROUND_ACCENT: '#2c2d35',
			BACKGROUND_APP_LAUNCHER_CARD_DEFAULT: '#131318',
			BACKGROUND_APP_LAUNCHER_ROW_DEFAULT: '#131318',
			BACKGROUND_BASE_LOW: '#000000', // colours the Inbox header and list, the Username and...
			BACKGROUND_BASE_LOWER: '#000000', // colours the fades behind the server profile bar and...
			BACKGROUND_BASE_LOWEST: '#000000', // colours the outer app canvas behind the server rail and...
			BACKGROUND_BRAND: '#5865f2', // colours the selected Messages button in the server sidebar
			BACKGROUND_CODE: '#5865f214', // colours inline code and fenced-code backgrounds
			BACKGROUND_FEEDBACK_CRITICAL: '#da373c',
			BACKGROUND_FEEDBACK_INFO: '#0074e314',
			BACKGROUND_FEEDBACK_NOTIFICATION: '#f23f43', // fills direct-mention count pills and the notification...
			BACKGROUND_FEEDBACK_POSITIVE: '#00854514',
			BACKGROUND_FEEDBACK_WARNING: '#f0b2321a',
			BACKGROUND_MOD_MUTED: '#6c6f7c29', // colours the floating sheet drag handle
			BACKGROUND_MOD_NORMAL: '#6c6f7c33', // colours the Boost Goal pill background
			BACKGROUND_MOD_STRONG: '#6c6f7c2e', // fills lower-priority mention count pills and the...
			BACKGROUND_MOD_SUBTLE: '#6c6f7c1f', // colours the highlighted context-menu action
			BACKGROUND_SCRIM: '#212229bf', // dims the area behind bottom sheets, including the server...
			BACKGROUND_SCRIM_LIGHTBOX: '#000000eb',
			BACKGROUND_SECONDARY_ALT: '#2c2d35',
			BACKGROUND_SURFACE_HIGH: '#131318', // fills raised cards and the ring around the unread Pinned...
			BACKGROUND_SURFACE_HIGHEST: '#212229', // colours the default toast surface
			BACKGROUND_TILE_GRADIENT_PINK_END: '#6600664d',
			BACKGROUND_TILE_GRADIENT_PINK_START: '#b3269c4d',
			BACKGROUND_VOICE_MUTED: '#ffffff', // colours the muted microphone button background
			BADGE_NOTIFICATION_BACKGROUND: '#f23f43', // colours the notification badge fill
			BG_SURFACE_RAISED: '#131318',
			BLACK: '#000000',
			BLUR_FALLBACK: '#212229f5',
			BLUR_FALLBACK_PRESSED: '#1c1d23f5',
			BORDER_FEEDBACK_CRITICAL: '#fa777b',
			BORDER_FEEDBACK_INFO: '#2eb6ff',
			BORDER_FEEDBACK_POSITIVE: '#2dc771',
			BORDER_FEEDBACK_WARNING: '#f0b232',
			BORDER_FOCUS: '#00aafc',
			BORDER_MUTED: '#6c6f7c14', // outlines the floating profile bar
			BORDER_NORMAL: '#97979f3d', // colours the default toast border
			BORDER_STRONG: '#6c6f7c3d', // colours the strong outline of a native Card
			BORDER_SUBTLE: '#6c6f7c24', // colours Settings row separators, the Inbox header...
			BORDER_VOICE_MUTED: '#ffffff',
			BUTTON_DANGER_BACKGROUND_DISABLED: '#da373c',
			BUTTON_OUTLINE_BRAND_BACKGROUND_HOVER: '#5865f2',
			BUTTON_OUTLINE_BRAND_BORDER_ACTIVE: '#4752c4',
			BUTTON_OUTLINE_PRIMARY_TEXT: '#ffffff',
			CARD_BACKGROUND_DEFAULT: '#131318',
			CARD_BORDER_DEFAULT: '#6c6f7c24',
			CARD_MUTED_BG: '#6c6f7c29', // colours grouped Settings and action-sheet rows, and...
			CARD_MUTED_PRESSED_BG: '#6c6f7c1f',
			CARD_PRIMARY_PRESSED_BG: '#0c0c10',
			CARD_SECONDARY_BACKGROUND_ACTIVE: '#08080b',
			CARD_SECONDARY_BACKGROUND_DEFAULT: '#0c0c10', // colours the surface of a native secondary Card
			CARD_SECONDARY_BG: '#0c0c10',
			CARD_SECONDARY_PRESSED_BG: '#08080b',
			CONTENT_INVENTORY_OVERLAY_TEXT_PRIMARY: '#ffffffd9',
			CONTENT_INVENTORY_OVERLAY_TEXT_SECONDARY: '#ffffffb3',
			CONTEXT_MENU_BACKDROP_BACKGROUND: '#000000b3',
			CONTROL_BRAND_FOREGROUND: '#949cf7',
			CONTROL_BRAND_FOREGROUND_NEW: '#949cf7',
			CONTROL_CONNECTED_BACKGROUND_ACTIVE: '#1f703c', // colours the connected button fill while it is held down
			CONTROL_CONNECTED_BACKGROUND_DEFAULT: '#248045', // colours the fill of active buttons
			CONTROL_CONNECTED_BORDER_ACTIVE: '#1f703c', // colours the connected button border while it is held down
			CONTROL_CONNECTED_BORDER_DEFAULT: '#23a55a', // colours the outline of active buttons
			CONTROL_CONNECTED_TEXT_DEFAULT: '#ffffff', // colours the label text of active buttons
			CONTROL_CRITICAL_PRIMARY_BACKGROUND_ACTIVE: '#bb3033', // colours the destructive button fill while it is held down
			CONTROL_CRITICAL_PRIMARY_BACKGROUND_DEFAULT: '#da373c', // colours the fill of destructive buttons
			CONTROL_CRITICAL_PRIMARY_BORDER_ACTIVE: '#bb3033', // colours the destructive button border while it is held down
			CONTROL_CRITICAL_PRIMARY_BORDER_DEFAULT: '#da373c', // colours the outline of destructive buttons
			CONTROL_CRITICAL_PRIMARY_TEXT_DEFAULT: '#ffffff', // colours the label text of destructive buttons
			CONTROL_CRITICAL_SECONDARY_BACKGROUND_ACTIVE: '#6c6f7c2e', // colours the held critical secondary button fill
			CONTROL_CRITICAL_SECONDARY_BACKGROUND_DEFAULT: '#6c6f7c1f', // colours the critical secondary button fill
			CONTROL_CRITICAL_SECONDARY_BORDER_ACTIVE: '#6c6f7c14', // colours the held critical secondary button outline
			CONTROL_CRITICAL_SECONDARY_BORDER_DEFAULT: '#6c6f7c14', // colours the critical secondary button outline
			CONTROL_CRITICAL_SECONDARY_TEXT_DEFAULT: '#fa777b', // colours the critical secondary button label
			CONTROL_EXPRESSIVE_BACKGROUND_DEFAULT: '#ffffff',
			CONTROL_EXPRESSIVE_TEXT_DEFAULT: '#000000', // colours the label on an expressive button
			CONTROL_ICON_ONLY_BACKGROUND_ACTIVE: '#6c6f7c2e', // colours the held icon-only button background
			CONTROL_ICON_ONLY_ICON_ACTIVE: '#d3d5d9',
			CONTROL_ICON_ONLY_ICON_DEFAULT: '#9597a3', // colours the icon-only button glyph
			CONTROL_OVERLAY_PRIMARY_BACKGROUND_ACTIVE: '#dddee1', // colours the premium secondary button fill while pressed
			CONTROL_OVERLAY_PRIMARY_BACKGROUND_DEFAULT: '#ffffff', // colours the experimental premium secondary button background
			CONTROL_OVERLAY_PRIMARY_BORDER_DEFAULT: '#ffffff',
			CONTROL_OVERLAY_PRIMARY_TEXT_DEFAULT: '#0c0c10', // colours the label text of primary overlay buttons
			CONTROL_OVERLAY_SECONDARY_BACKGROUND_ACTIVE: '#000000a3', // fills the secondary overlay button while pressed
			CONTROL_OVERLAY_SECONDARY_BACKGROUND_DEFAULT: '#0000008a', // colours the fill of secondary overlay buttons
			CONTROL_OVERLAY_SECONDARY_BORDER_DEFAULT: '#0000008a',
			CONTROL_OVERLAY_SECONDARY_TEXT_DEFAULT: '#ffffff', // colours the label text of secondary overlay buttons
			CONTROL_PRIMARY_BACKGROUND_ACTIVE: '#4752c4',
			CONTROL_PRIMARY_BACKGROUND_DEFAULT: '#5865f2', // colours the fill of primary buttons
			CONTROL_PRIMARY_BORDER_ACTIVE: '#4752c4', // outlines the primary button while it is held down
			CONTROL_PRIMARY_BORDER_DEFAULT: '#5865f2', // colours the outline of primary buttons
			CONTROL_PRIMARY_TEXT_DEFAULT: '#ffffff', // colours the label text of primary buttons
			CONTROL_SECONDARY_BACKGROUND_ACTIVE: '#383a43', // colours the secondary button fill while it is held down
			CONTROL_SECONDARY_BACKGROUND_DEFAULT: '#2c2d35', // colours the fill of secondary and tertiary buttons
			CONTROL_SECONDARY_BORDER_ACTIVE: '#6c6f7c14', // colours the secondary button border while it is held down
			CONTROL_SECONDARY_BORDER_DEFAULT: '#6c6f7c24', // colours the outline of secondary and tertiary buttons
			CONTROL_SECONDARY_TEXT_DEFAULT: '#dddee1', // colours the label text of secondary and tertiary buttons
			CUSTOM_STATUS_BUBBLE_BG: '#212229',
			DATEPICKER_RANGE_BACKGROUND_DEFAULT: '#5865f266',
			DATEPICKER_RANGE_BACKGROUND_HOVER: '#5865f299',
			EMBED_BACKGROUND: '#131318', // colours V2 container backgrounds
			EMBED_BACKGROUND_ALTERNATE: '#131318',
			EXPRESSIVE_GRADIENT_BLUE_END: '#161a8a40',
			EXPRESSIVE_GRADIENT_BLUE_START: '#5865f240',
			EXPRESSIVE_GRADIENT_GREEN_END: '#00663840',
			EXPRESSIVE_GRADIENT_GREEN_START: '#21bb6340',
			EXPRESSIVE_GRADIENT_NITRO_GREEN_END: '#1414cb4d',
			EXPRESSIVE_GRADIENT_NITRO_GREEN_START: '#21bb634d',
			EXPRESSIVE_GRADIENT_NITRO_PINK_END: '#1414cb4d',
			EXPRESSIVE_GRADIENT_NITRO_PINK_START: '#8c13814d',
			EXPRESSIVE_GRADIENT_PINK_END: '#66006640',
			EXPRESSIVE_GRADIENT_PINK_START: '#b3269c40',
			EXPRESSIVE_GRADIENT_PURPLE_END: '#3e168940',
			EXPRESSIVE_GRADIENT_PURPLE_START: '#a056f240',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_BRONZE_END: '#d93d094d',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_BRONZE_START: '#fe92424d',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_DIAMOND_END: '#612caf4d',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_DIAMOND_START: '#a056f24d',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_EMERALD_END: '#108e4d4d',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_EMERALD_START: '#35ed7e4d',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_GOLD_END: '#fcb0144d',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_GOLD_START: '#f3ba2f4d',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_OPAL_END: '#0074e34d',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_OPAL_START: '#4cb5bf4d',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_PLATINUM_END: '#006b754d',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_PLATINUM_START: '#79cdd64d',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_RUBY_END: '#6206154d',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_RUBY_START: '#de464a4d',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_SILVER_END: '#43434c4d',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_SILVER_START: '#d4d5d84d',
			GRADIENT_PROGRESS_PILL_BACKGROUND: '#36373e',
			GUILD_FOLDER_BACKGROUND: '#6c6f7c29',
			GUILD_NOTIFICATIONS_BOTTOM_SHEET_PILL_BACKGROUND: '#1e1f22',
			GUILD_PROFILE_BANNER_BACKGROUND_DEFAULT: '#000000',
			CHANNEL_BACKGROUND_DEFAULT: '#000000', // colours the message-list background
			CHANNEL_ICON: '#818491', // colours channel icons for read channels and Channels & Roles
			CHANNELS_DEFAULT: '#9597a3',
			CHANNELTEXTAREA_BACKGROUND: '#131318',
			CHAT_BANNER_BG: '#000000', // colours the add-channel banner surface
			CHAT_BORDER: '#1c1d23',
			CHAT_INPUT_ACTION_BUTTON_BACKGROUND: '#bcc1fa1a',
			CHAT_INPUT_ACTION_BUTTON_ICON_DEFAULT_TINT: '#dddee1', // colours the attachment, gift and microphone icons
			CHAT_INPUT_ACTION_ICON_ACTIVE_TINT: '#7984f5',
			CHAT_INPUT_BACKGROUND: '#bcc1fa1a',
			CHAT_INPUT_ICON_DEFAULT_TINT: '#c7c8ce', // colours the emoji-picker toggle in the composer
			CHAT_INPUT_SEND_BUTTON_ACTIVE_BACKGROUND: '#5865f2', // colours the send button when a message draft is present
			CHAT_INPUT_SEND_BUTTON_ICON_ACTIVE_TINT: '#ffffff', // colours the send arrow when a message draft is present
			CHECKBOX_BACKGROUND_DEFAULT: '#00000000', // colours the fill of unchecked checkboxes
			CHECKBOX_BACKGROUND_SELECTED_DEFAULT: '#5865f2', // colours the fill of checked checkboxes
			CHECKBOX_BORDER_DEFAULT: '#c7c8ce', // colours the outline of unchecked checkboxes
			CHECKBOX_BORDER_SELECTED_DEFAULT: '#5865f2', // colours the outline of checked checkboxes
			CHECKBOX_ICON_ACTIVE: '#ffffff', // colours the check mark inside checked checkboxes
			ICON_DEFAULT: '#dddee1', // colours the speaker glyph in the server activity indicator
			ICON_FEEDBACK_CRITICAL: '#f23f43', // colours the feedback icon of a critical toast
			ICON_FEEDBACK_INFO: '#00aafc',
			ICON_FEEDBACK_NOTIFICATION: '#f23f43',
			ICON_FEEDBACK_POSITIVE: '#2dc771', // colours the feedback icon of a success toast
			ICON_FEEDBACK_WARNING: '#f0b232',
			ICON_MUTED: '#5b5e6a', // colours the emoji sheet handle
			ICON_OVERLAY_DARK: '#000000',
			ICON_OVERLAY_LIGHT: '#ffffff',
			ICON_STATUS_DND: '#f23f43',
			ICON_STATUS_IDLE: '#f0b232',
			ICON_STATUS_OFFLINE: '#9597a3',
			ICON_STATUS_ONLINE: '#23a55a',
			ICON_STRONG: '#d3d5d9', // colours the channel-type icon beside the title
			ICON_SUBTLE: '#9597a3', // colours the back and search icons in this header
			ICON_TRANSPARENT: '#00000000', // colours the transparent backgrounds of unselected categories
			ICON_VOICE_CONNECTED: '#26b968', // listening icon at the top right of activity cards
			ICON_VOICE_DISCONNECTED: '#fa777b',
			ICON_VOICE_MUTED: '#f23f43',
			ICON_VOICE_SPEAKING: '#26b968',
			INLINENOTICE_BORDER_CRITICAL: '#d22d3999',
			INLINENOTICE_BORDER_INFO: '#0074e399',
			INLINENOTICE_BORDER_POSITIVE: '#00854599',
			INLINENOTICE_BORDER_WARNING: '#f8a300b8',
			INPUT_BACKGROUND_DEFAULT: '#bcc1fa1a', // fills the Settings search field, password inputs, and...
			INPUT_BORDER_ACTIVE: '#6c6f7c3d', // colours the outline of a focused text input
			INPUT_BORDER_DEFAULT: '#6c6f7c52', // outlines the Settings search field, password inputs, and...
			INPUT_BORDER_ERROR_DEFAULT: '#fa777b', // colours the outline of inputs in an error state
			INPUT_ICON_DEFAULT: '#dddee1', // colours the magnifying-glass icon in the Settings search...
			INPUT_PLACEHOLDER_TEXT_DEFAULT: '#9597a3', // colours the placeholder text inside the empty Settings...
			INPUT_TEXT_DEFAULT: '#dddee1',
			INPUT_TEXT_ERROR_DEFAULT: '#dddee1',
			INTERACTIVE_ACCENT_BACKGROUND_ACTIVE: '#3a48a3',
			INTERACTIVE_ACCENT_BACKGROUND_DEFAULT: '#6c6f7c1f',
			INTERACTIVE_ACCENT_BACKGROUND_SELECTED: '#5865f2',
			INTERACTIVE_BACKGROUND_ACTIVE: '#4d505b7a', // colours the selected emoji-category highlight
			INTERACTIVE_BACKGROUND_HOVER: '#4d505b4d',
			INTERACTIVE_BACKGROUND_SELECTED: '#4d505b99',
			INTERACTIVE_ICON_ACTIVE: '#e4e5e8',
			INTERACTIVE_ICON_DEFAULT: '#c7c8ce', // colours the category glyphs and backspace icon
			INTERACTIVE_ICON_HOVER: '#dddee1',
			INTERACTIVE_MUTED: '#4d505b',
			INTERACTIVE_TEXT_ACTIVE: '#e4e5e8', // colours unread channel icons and unread indicators
			INTERACTIVE_TEXT_DEFAULT: '#c7c8ce', // colours the Settings close control and row chevrons, and...
			INTERACTIVE_TEXT_HOVER: '#dddee1',
			KEYWORD_HIGHLIGHT_BACKGROUND: '#000000',
			LEGACY_ANDROID_BLUR_OVERLAY_DEFAULT: '#23242880',
			LEGACY_ANDROID_BLUR_OVERLAY_ULTRA_THIN: '#00000006',
			LEGACY_BLUR_FALLBACK_DEFAULT: '#232428f9',
			LEGACY_BLUR_FALLBACK_ULTRA_THIN: '#000000f2',
			MENTION_BACKGROUND: '#5865f280',
			MENTION_FOREGROUND: '#d4d7fc', // colours the text inside a rendered mention
			MESSAGE_AUTOMOD_BACKGROUND_DEFAULT: '#fa777b14',
			MESSAGE_AUTOMOD_BACKGROUND_HOVER: '#f23f431a',
			MESSAGE_BACKGROUND_HOVER: '#18191f',
			MESSAGE_HIGHLIGHT_BACKGROUND_DEFAULT: '#949cf714', // colours the message selected as your reply target
			MESSAGE_HIGHLIGHT_BACKGROUND_HOVER: '#949cf70f',
			MESSAGE_MENTIONED_BACKGROUND_DEFAULT: '#fcc14514', // colours the background of messages that mention you,...
			MESSAGE_MENTIONED_BACKGROUND_HOVER: '#f0b23214',
			MESSAGES_ITEM_CHANNEL_TEXT_DEFAULT: '#818491', // colours conversation names in the Messages list
			MOBILE_ACTIONSHEET_BACKGROUND: '#000000', // colours the Settings hub, Password page header, channel...
			MOBILE_ACTIONSHEET_GRADIENT_BACKGROUND_DEFAULT: '#000000', // colours the native message action sheet background
			MOBILE_ALERT_BACKGROUND_DEFAULT: '#000000', // colours the native alert dialog surface
			MOBILE_ANDROID_BUTTON_BACKGROUND_RIPPLE: '#ffffff12',
			MOBILE_BACKGROUND_SCRIM_OPAQUE: '#212229',
			MOBILE_COACHMARK_BACKGROUND_DEFAULT: '#212229',
			MOBILE_COACHMARK_BORDER_DEFAULT: '#212229',
			MOBILE_COMMAND_BAR_BACKGROUND: '#1e1f22',
			MOBILE_COMMAND_BAR_DIVIDER: '#111214',
			MOBILE_COMMAND_CATEGORIES_BACKGROUND: '#000000', // colours the command picker category bar
			MOBILE_EMBED_BACKGROUND_DEFAULT: '#131318',
			MOBILE_EMOJI_BUTTON_BACKGROUND: '#6c6f7c2e', // colours the quick-reaction button backgrounds
			MOBILE_EXPRESSION_PICKER_BACKGROUND_DEFAULT: '#000000', // colours the expression-picker surface behind the emoji grid
			MOBILE_FLOATING_ACCESSORY_BACKGROUND: '#131318', // colours the command suggestion panel background
			MOBILE_FLOATING_ACCESSORY_BORDER: '#6c6f7c24', // colours the outline around command suggestions
			MOBILE_FLOATINGBAR_BACKGROUND: '#212229', // colours the floating profile-bar surface
			MOBILE_FLOATINGBAR_BACKGROUND_HIGHER: '#212229',
			MOBILE_FLOATINGBAR_BACKGROUND_NAMEPLATE: '#212229', // colours the profile bar backing when a nameplate is active
			MOBILE_FLOATINGBAR_BACKGROUND_SCRIM: '#000000',
			MOBILE_GUILDBAR_ICON_BACKGROUND_DEFAULT: '#131318', // colours unselected server tiles in the rail
			MOBILE_GUILDBAR_ICON_DEFAULT: '#c7c8ce', // colours the Direct Messages and Favourites rail glyphs
			MOBILE_HEADER_BORDER: '#6c6f7c24',
			MOBILE_HEADER_ICON_DEFAULT: '#c7c8ce',
			MOBILE_CHANNEL_ITEM_BACKGROUND_SELECTED: '#6c6f7c29',
			MOBILE_CHAT_NEW_MESSAGE_BORDER: '#f23f4333', // colours the unread-message divider line
			MOBILE_CHAT_NEW_MESSAGE_TEXT: '#f23f43', // colours the unread-message count label
			MOBILE_CHATINPUT_BACKGROUND_ACTIVE: '#212229', // colours the focused message composer background
			MOBILE_CHATINPUT_BACKGROUND_DEFAULT: '#212229', // colours the message-composer surface
			MOBILE_CHATINPUT_BORDER_ACTIVE: '#6c6f7c24', // colours the outline of the focused message composer
			MOBILE_CHATINPUT_BORDER_DEFAULT: '#6c6f7c24', // colours the thin outline around the composer
			MOBILE_KEYBOARD_GAP_BACKGROUND: '#000000', // colours the channel bottom inset behind the keyboard area
			MOBILE_KEYBOARD_PANEL_BACKGROUND: '#000000',
			MOBILE_LEGACY_BUTTON_SECONDARY_BACKGROUND_DEFAULT: '#2c2d35',
			MOBILE_LEGACY_BUTTON_SECONDARY_BORDER_DEFAULT: '#5865f2',
			MOBILE_LEGACY_BUTTON_SECONDARY_TEXT_DEFAULT: '#ffffff',
			MOBILE_SEARCHBAR_GRADIENT_BACKGROUND: '#000000',
			MOBILE_SEGMENTED_CONTROL_BACKGROUND: '#bcc1fa1a', // colours the background behind the Family Centre tabs
			MOBILE_SEGMENTED_CONTROL_INDICATOR_BACKGROUND: '#2c2d35', // colours the selected tab indicator in Family Centre
			MOBILE_TEXT_HEADING_PRIMARY: '#ecedef', // colours the Settings title and the channel name in the...
			MOBILE_THREAD_EMBED_BACKGROUND: '#6c6f7c1f',
			MOBILE_TOAST_BACKGROUND_DEFAULT: '#212229', // colours the native New channel badge surface
			MOBILE_TYPING_INDICATOR_BACKGROUND_DEFAULT: '#000000',
			MOBILE_UNREADBAR_TEXT_DEFAULT: '#7984f5',
			MOBILE_VOICE_MESSAGE_RECORDING_SPINNER_COLOR: '#ffffff',
			MOBILE_VOICE_MESSAGE_RECORDING_WAVEFORM_BAR_BACKGROUND: '#ffffff',
			MOBILE_VOICE_PANEL_BACKGROUND: '#000000',
			MOBILE_VOICE_PANEL_BADGE_BACKGROUND: '#131318',
			MODAL_BACKGROUND: '#31323b',
			MODAL_FOOTER_BACKGROUND: '#2c2d35',
			NAVIGATOR_HEADER_TINT: '#ffffff',
			NOTICE_BACKGROUND_POSITIVE: '#001603',
			OVERLAY_BACKDROP_LIGHTBOX: '#000000eb',
			PANEL_BG: '#0f1014', // colours the server channel-list panel
			POLLS_NORMAL_IMAGE_BACKGROUND: '#232428',
			POLLS_VICTOR_FILL: '#23a55a33',
			POLLS_VOTED_FILL: '#5865f233',
			PREMIUM_NITRO_PINK_TEXT: '#c269c3',
			PROFILE_GRADIENT_NOTE_BACKGROUND: '#0000004d',
			PROFILE_GRADIENT_OVERLAY: '#00000099',
			PROFILE_GRADIENT_OVERLAY_SYNCED_WITH_USER_THEME: '#000000cc',
			PROFILE_GRADIENT_ROLE_PILL_BACKGROUND: '#23242880',
			PROFILE_GRADIENT_ROLE_PILL_BORDER: '#ffffff33',
			PROFILE_GRADIENT_SECTION_BOX: '#00000073',
			PROGRESSBAR_INDICATOR_BACKGROUND: '#5865f2',
			PROGRESSBAR_TRACK_BACKGROUND: '#6c6f7c2e',
			RADIO_BORDER_DEFAULT: '#c7c8ce', // colours the outlines of unselected radio controls
			REACTION_BACKGROUND_DEFAULT: '#6c6f7c2e', // colours the unselected forum reaction fill
			REACTION_BACKGROUND_REACTED_DEFAULT: '#5865f226',
			REACTION_BORDER_DEFAULT: '#6c6f7c3d', // colours the unselected forum reaction border
			REACTION_BORDER_REACTED_DEFAULT: '#4752c4',
			REACTION_TEXT_ACTIVE: '#e4e5e8',
			REACTION_TEXT_DEFAULT: '#c7c8ce',
			REACTION_TEXT_HOVER: '#dddee1',
			REACTION_TEXT_REACTED_DEFAULT: '#dee0fc',
			REDESIGN_ACTIVITY_CARD_BADGE_ICON: '#6c6f7c',
			REDESIGN_BUTTON_PREMIUM_PRIMARY_PINK_FOR_GRADIENT: '#ab5d8a',
			REDESIGN_BUTTON_PREMIUM_PRIMARY_PRESSED_BACKGROUND: '#0000001a', // colours the premium primary button fill while pressed
			REDESIGN_BUTTON_PREMIUM_PRIMARY_PURPLE_FOR_GRADIENT: '#8547c6', // colours the first stop of the premium primary button...
			REDESIGN_BUTTON_PREMIUM_PRIMARY_PURPLE_FOR_GRADIENT_2: '#b845c1', // colours the second stop of the premium primary button...
			REDESIGN_BUTTON_TERTIARY_BACKGROUND: '#bcc1fa1a', // colours tertiary toolbar button backgrounds
			REDESIGN_BUTTON_TERTIARY_PRESSED_BACKGROUND: '#6c6f7c33',
			REDESIGN_BUTTON_TERTIARY_PRESSED_TEXT: '#c7c8ce',
			REDESIGN_BUTTON_TERTIARY_TEXT: '#dddee1', // colours tertiary toolbar button icons
			REDESIGN_CHANNEL_NAME_MUTED_TEXT: '#818491', // colours read channel names and Channels & Roles text
			REDESIGN_CHANNEL_NAME_TEXT: '#ecedef', // colours unread channel names in the server list
			REDESIGN_CHAT_INPUT_BACKGROUND: '#bcc1fa1a',
			REDESIGN_IMAGE_BUTTON_PRESSED_BACKGROUND: '#00000014',
			REDESIGN_INPUT_CONTROL_ACTIVE_BG: '#2c2d35',
			REDESIGN_INPUT_CONTROL_SELECTED: '#5865f2', // fills selected radio controls and the active portion of...
			SHARE_CHAT_INPUT_BACKGROUND: '#bcc1fa1a',
			SLIDER_TRACK_BACKGROUND: '#3f4048', // colours the unfilled portion of the slider track
			SPINE_DEFAULT: '#2c2d35', // colours channel-list thread connectors and the vertical...
			SPOILER_HIDDEN_BACKGROUND: '#41434d', // colours the cover over hidden spoiler text
			SPOILER_REVEALED_BACKGROUND: '#6c6f7c29',
			STAGE_CARD_PILL_BG: '#0c0c10',
			STANDALONE_CHANNEL_CONTENT_BACKGROUND: '#000000', // colours the channel header and status-bar backdrop
			STANDALONE_CHANNEL_HEADER_BORDER: '#6c6f7c3d', // colours the divider below the channel header
			STATUS_DANGER: '#f23f43',
			STATUS_ONLINE: '#23a55a',
			STATUS_POSITIVE: '#23a55a', // colours the positive activity icon in the profile bar
			STATUS_POSITIVE_BACKGROUND: '#248045',
			STATUS_POSITIVE_TEXT: '#ffffff',
			STATUS_SPEAKING: '#23a55a',
			STATUS_WARNING: '#f0b232',
			STATUS_WARNING_BACKGROUND: '#f0b232',
			STATUS_WARNING_TEXT: '#000000',
			STEAM_REVIEW_TEXT_MIXED: '#e09000',
			STEAM_REVIEW_TEXT_NEGATIVE: '#e55455',
			STEAM_REVIEW_TEXT_POSITIVE: '#3286e9',
			SWITCH_BACKGROUND_DEFAULT: '#6c6f7c33', // colours the track fill of switches that are off
			SWITCH_BACKGROUND_SELECTED_DEFAULT: '#5865f2', // colours the track fill of switches that are on
			SWITCH_BORDER_DEFAULT: '#6c6f7c33', // colours the track outline of switches that are off
			SWITCH_BORDER_SELECTED_DEFAULT: '#6c6f7c33', // colours the track outline of switches that are on
			SWITCH_THUMB_BACKGROUND_DEFAULT: '#ffffff', // colours the thumb of switches that are off
			SWITCH_THUMB_BACKGROUND_SELECTED_DEFAULT: '#ffffff', // colours the thumb of switches that are on
			SWITCH_THUMB_ICON_ACTIVE: '#5865f2',
			SWITCH_THUMB_ICON_DEFAULT: '#000000',
			TAB_BAR_BACKGROUND: '#131318',
			TAB_LABEL_TEXT_DEFAULT: '#c7c8ce',
			TAB_LABEL_TEXT_FOCUSED: '#e4e5e8',
			TABLEROW_BACKGROUND_DEFAULT: '#131318', // colours the default plugin-card background and member...
			TABLEROW_BACKGROUND_PRESSED: '#0c0c10',
			TABLEROW_ICON_COLOR_DEFAULT: '#c7c8ce', // colours the leading icons in Settings rows
			TEXT_BRAND: '#7984f5', // colours the improved update heading and divider
			TEXT_CODE: '#d4d5d8',
			TEXT_DEFAULT: '#dddee1', // colours the Boost Goal text, count and chevron
			TEXT_FEEDBACK_CRITICAL: '#fa777b', // colours error messages, their icon and required-field...
			TEXT_FEEDBACK_INFO: '#2eb6ff',
			TEXT_FEEDBACK_POSITIVE: '#2dc771', // colours the added update heading and divider
			TEXT_FEEDBACK_WARNING: '#f0b232', // colours the in progress update heading and divider
			TEXT_LINK: '#3c8ceb', // colours the Learn more link in the Family Centre...
			TEXT_MUTED: '#818491', // colours trailing Settings details, the chat composer...
			TEXT_OVERLAY_DARK: '#000000',
			TEXT_OVERLAY_LIGHT: '#ffffff', // colours the Join Voice button label
			TEXT_STATUS_DND: '#f23f43',
			TEXT_STATUS_IDLE: '#f0b232',
			TEXT_STATUS_OFFLINE: '#9597a3',
			TEXT_STATUS_ONLINE: '#23a55a', // colours the online-status dot beside the member count
			TEXT_STRONG: '#dddee1', // colours primary Settings row labels
			TEXT_SUBTLE: '#a8aab4', // colours Settings section headings, the chat online...
			TEXT_VOICE_CONNECTED: '#26b968',
			TEXT_VOICE_DISCONNECTED: '#f85b5f',
			TEXT_VOICE_SPEAKING: '#26b968',
			THEME_LOCKED_BLUR_FALLBACK: '#1e1f22f5',
			THREAD_CHANNEL_SPINE: '#4d505b',
			USER_PROFILE_ABOUT_ME_HEADING_TEXT: '#dddee1', // section headings on profiles, like "Bio"
			USER_PROFILE_CONTAINER_BACKGROUND: '#131318',
			USER_PROFILE_GRADIENT_BACKGROUND: '#000000', // your profile (the You page) background when you have no...
			VOICE_CHANNEL_USER_LIMIT_ACCENT_BACKGROUND: '#000000',
			VOICE_CHANNEL_USER_LIMIT_BACKGROUND: '#000000',
			VOICE_CHANNEL_USER_LIMIT_ICON: '#9597a3',
			VOICE_CHANNEL_USER_LIMIT_TEXT: '#9597a3',
			VOICE_VIDEO_VIDEO_TILE_BACKGROUND: '#2c2d3566',
			VOICE_VIDEO_VIDEO_TILE_BLUR_FALLBACK: '#1e1f227a',
			WHITE: '#ffffff', // colours selected server initials and the digits on...
		},
		darker: {
			ACTIVITY_TIMEBAR_PROGRESS_BACKGROUND: '#e4e5e8',
			ANDROID_NAVIGATION_BAR_BACKGROUND: '#0f1014',
			ANDROID_NAVIGATION_SCRIM_BACKGROUND: '#0f101480', // colours the navigation strip while the picker is open
			APP_FRAME_BORDER: '#6c6f7c3d', // outlines the server panel
			APP_MESSAGE_EMBED_SECONDARY_TEXT: '#ffffffb3',
			BACKGROUND_ACCENT: '#2c2d35',
			BACKGROUND_APP_LAUNCHER_CARD_DEFAULT: '#131318',
			BACKGROUND_APP_LAUNCHER_ROW_DEFAULT: '#131318',
			BACKGROUND_BASE_LOW: '#000000', // colours the Inbox header and list, the Username and...
			BACKGROUND_BASE_LOWER: '#000000', // colours the fades behind the server profile bar and...
			BACKGROUND_BASE_LOWEST: '#000000', // colours the outer app canvas behind the server rail and...
			BACKGROUND_BRAND: '#5865f2', // colours the selected Messages button in the server sidebar
			BACKGROUND_CODE: '#5865f214', // colours inline code and fenced-code backgrounds
			BACKGROUND_FEEDBACK_CRITICAL: '#da373c',
			BACKGROUND_FEEDBACK_INFO: '#0074e314',
			BACKGROUND_FEEDBACK_NOTIFICATION: '#f23f43', // fills direct-mention count pills and the notification...
			BACKGROUND_FEEDBACK_POSITIVE: '#00854514',
			BACKGROUND_FEEDBACK_WARNING: '#f0b2321a',
			BACKGROUND_MOD_MUTED: '#6c6f7c29', // colours the floating sheet drag handle
			BACKGROUND_MOD_NORMAL: '#6c6f7c33', // colours the Boost Goal pill background
			BACKGROUND_MOD_STRONG: '#6c6f7c2e', // fills lower-priority mention count pills and the...
			BACKGROUND_MOD_SUBTLE: '#6c6f7c1f', // colours the highlighted context-menu action
			BACKGROUND_SCRIM: '#212229bf', // dims the area behind bottom sheets, including the server...
			BACKGROUND_SCRIM_LIGHTBOX: '#000000eb',
			BACKGROUND_SECONDARY_ALT: '#2c2d35',
			BACKGROUND_SURFACE_HIGH: '#131318', // fills raised cards and the ring around the unread Pinned...
			BACKGROUND_SURFACE_HIGHEST: '#212229', // colours the default toast surface
			BACKGROUND_TILE_GRADIENT_PINK_END: '#6600664d',
			BACKGROUND_TILE_GRADIENT_PINK_START: '#b3269c4d',
			BACKGROUND_VOICE_MUTED: '#ffffff', // colours the muted microphone button background
			BADGE_NOTIFICATION_BACKGROUND: '#f23f43', // colours the notification badge fill
			BG_SURFACE_RAISED: '#131318',
			BLACK: '#000000',
			BLUR_FALLBACK: '#212229f5',
			BLUR_FALLBACK_PRESSED: '#1c1d23f5',
			BORDER_FEEDBACK_CRITICAL: '#fa777b',
			BORDER_FEEDBACK_INFO: '#2eb6ff',
			BORDER_FEEDBACK_POSITIVE: '#2dc771',
			BORDER_FEEDBACK_WARNING: '#f0b232',
			BORDER_FOCUS: '#00aafc',
			BORDER_MUTED: '#6c6f7c14', // outlines the floating profile bar
			BORDER_NORMAL: '#97979f3d', // colours the default toast border
			BORDER_STRONG: '#6c6f7c3d', // colours the strong outline of a native Card
			BORDER_SUBTLE: '#6c6f7c24', // colours Settings row separators, the Inbox header...
			BORDER_VOICE_MUTED: '#ffffff',
			BUTTON_DANGER_BACKGROUND_DISABLED: '#da373c',
			BUTTON_OUTLINE_BRAND_BACKGROUND_HOVER: '#5865f2',
			BUTTON_OUTLINE_BRAND_BORDER_ACTIVE: '#4752c4',
			BUTTON_OUTLINE_PRIMARY_TEXT: '#ffffff',
			CARD_BACKGROUND_DEFAULT: '#131318',
			CARD_BORDER_DEFAULT: '#6c6f7c24',
			CARD_MUTED_BG: '#6c6f7c29', // colours grouped Settings and action-sheet rows, and...
			CARD_MUTED_PRESSED_BG: '#6c6f7c1f',
			CARD_PRIMARY_PRESSED_BG: '#0c0c10',
			CARD_SECONDARY_BACKGROUND_ACTIVE: '#08080b',
			CARD_SECONDARY_BACKGROUND_DEFAULT: '#0c0c10', // colours the surface of a native secondary Card
			CARD_SECONDARY_BG: '#0c0c10',
			CARD_SECONDARY_PRESSED_BG: '#08080b',
			CONTENT_INVENTORY_OVERLAY_TEXT_PRIMARY: '#ffffffd9',
			CONTENT_INVENTORY_OVERLAY_TEXT_SECONDARY: '#ffffffb3',
			CONTEXT_MENU_BACKDROP_BACKGROUND: '#000000b3',
			CONTROL_BRAND_FOREGROUND: '#949cf7',
			CONTROL_BRAND_FOREGROUND_NEW: '#949cf7',
			CONTROL_CONNECTED_BACKGROUND_ACTIVE: '#1f703c', // colours the connected button fill while it is held down
			CONTROL_CONNECTED_BACKGROUND_DEFAULT: '#248045', // colours the fill of active buttons
			CONTROL_CONNECTED_BORDER_ACTIVE: '#1f703c', // colours the connected button border while it is held down
			CONTROL_CONNECTED_BORDER_DEFAULT: '#23a55a', // colours the outline of active buttons
			CONTROL_CONNECTED_TEXT_DEFAULT: '#ffffff', // colours the label text of active buttons
			CONTROL_CRITICAL_PRIMARY_BACKGROUND_ACTIVE: '#bb3033', // colours the destructive button fill while it is held down
			CONTROL_CRITICAL_PRIMARY_BACKGROUND_DEFAULT: '#da373c', // colours the fill of destructive buttons
			CONTROL_CRITICAL_PRIMARY_BORDER_ACTIVE: '#bb3033', // colours the destructive button border while it is held down
			CONTROL_CRITICAL_PRIMARY_BORDER_DEFAULT: '#da373c', // colours the outline of destructive buttons
			CONTROL_CRITICAL_PRIMARY_TEXT_DEFAULT: '#ffffff', // colours the label text of destructive buttons
			CONTROL_CRITICAL_SECONDARY_BACKGROUND_ACTIVE: '#6c6f7c2e', // colours the held critical secondary button fill
			CONTROL_CRITICAL_SECONDARY_BACKGROUND_DEFAULT: '#6c6f7c1f', // colours the critical secondary button fill
			CONTROL_CRITICAL_SECONDARY_BORDER_ACTIVE: '#6c6f7c14', // colours the held critical secondary button outline
			CONTROL_CRITICAL_SECONDARY_BORDER_DEFAULT: '#6c6f7c14', // colours the critical secondary button outline
			CONTROL_CRITICAL_SECONDARY_TEXT_DEFAULT: '#fa777b', // colours the critical secondary button label
			CONTROL_EXPRESSIVE_BACKGROUND_DEFAULT: '#ffffff',
			CONTROL_EXPRESSIVE_TEXT_DEFAULT: '#000000', // colours the label on an expressive button
			CONTROL_ICON_ONLY_BACKGROUND_ACTIVE: '#6c6f7c2e', // colours the held icon-only button background
			CONTROL_ICON_ONLY_ICON_ACTIVE: '#d3d5d9',
			CONTROL_ICON_ONLY_ICON_DEFAULT: '#9597a3', // colours the icon-only button glyph
			CONTROL_OVERLAY_PRIMARY_BACKGROUND_ACTIVE: '#dddee1', // colours the premium secondary button fill while pressed
			CONTROL_OVERLAY_PRIMARY_BACKGROUND_DEFAULT: '#ffffff', // colours the experimental premium secondary button background
			CONTROL_OVERLAY_PRIMARY_BORDER_DEFAULT: '#ffffff',
			CONTROL_OVERLAY_PRIMARY_TEXT_DEFAULT: '#0c0c10', // colours the label text of primary overlay buttons
			CONTROL_OVERLAY_SECONDARY_BACKGROUND_ACTIVE: '#000000a3', // fills the secondary overlay button while pressed
			CONTROL_OVERLAY_SECONDARY_BACKGROUND_DEFAULT: '#0000008a', // colours the fill of secondary overlay buttons
			CONTROL_OVERLAY_SECONDARY_BORDER_DEFAULT: '#0000008a',
			CONTROL_OVERLAY_SECONDARY_TEXT_DEFAULT: '#ffffff', // colours the label text of secondary overlay buttons
			CONTROL_PRIMARY_BACKGROUND_ACTIVE: '#4752c4',
			CONTROL_PRIMARY_BACKGROUND_DEFAULT: '#5865f2', // colours the fill of primary buttons
			CONTROL_PRIMARY_BORDER_ACTIVE: '#4752c4', // outlines the primary button while it is held down
			CONTROL_PRIMARY_BORDER_DEFAULT: '#5865f2', // colours the outline of primary buttons
			CONTROL_PRIMARY_TEXT_DEFAULT: '#ffffff', // colours the label text of primary buttons
			CONTROL_SECONDARY_BACKGROUND_ACTIVE: '#383a43', // colours the secondary button fill while it is held down
			CONTROL_SECONDARY_BACKGROUND_DEFAULT: '#2c2d35', // colours the fill of secondary and tertiary buttons
			CONTROL_SECONDARY_BORDER_ACTIVE: '#6c6f7c14', // colours the secondary button border while it is held down
			CONTROL_SECONDARY_BORDER_DEFAULT: '#6c6f7c24', // colours the outline of secondary and tertiary buttons
			CONTROL_SECONDARY_TEXT_DEFAULT: '#dddee1', // colours the label text of secondary and tertiary buttons
			CUSTOM_STATUS_BUBBLE_BG: '#212229',
			DATEPICKER_RANGE_BACKGROUND_DEFAULT: '#5865f266',
			DATEPICKER_RANGE_BACKGROUND_HOVER: '#5865f299',
			EMBED_BACKGROUND: '#131318', // colours V2 container backgrounds
			EMBED_BACKGROUND_ALTERNATE: '#131318',
			EXPRESSIVE_GRADIENT_BLUE_END: '#161a8a40',
			EXPRESSIVE_GRADIENT_BLUE_START: '#5865f240',
			EXPRESSIVE_GRADIENT_GREEN_END: '#00663840',
			EXPRESSIVE_GRADIENT_GREEN_START: '#21bb6340',
			EXPRESSIVE_GRADIENT_NITRO_GREEN_END: '#1414cb4d',
			EXPRESSIVE_GRADIENT_NITRO_GREEN_START: '#21bb634d',
			EXPRESSIVE_GRADIENT_NITRO_PINK_END: '#1414cb4d',
			EXPRESSIVE_GRADIENT_NITRO_PINK_START: '#8c13814d',
			EXPRESSIVE_GRADIENT_PINK_END: '#66006640',
			EXPRESSIVE_GRADIENT_PINK_START: '#b3269c40',
			EXPRESSIVE_GRADIENT_PURPLE_END: '#3e168940',
			EXPRESSIVE_GRADIENT_PURPLE_START: '#a056f240',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_BRONZE_END: '#d93d094d',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_BRONZE_START: '#fe92424d',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_DIAMOND_END: '#612caf4d',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_DIAMOND_START: '#a056f24d',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_EMERALD_END: '#108e4d4d',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_EMERALD_START: '#35ed7e4d',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_GOLD_END: '#fcb0144d',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_GOLD_START: '#f3ba2f4d',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_OPAL_END: '#0074e34d',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_OPAL_START: '#4cb5bf4d',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_PLATINUM_END: '#006b754d',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_PLATINUM_START: '#79cdd64d',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_RUBY_END: '#6206154d',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_RUBY_START: '#de464a4d',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_SILVER_END: '#43434c4d',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_SILVER_START: '#d4d5d84d',
			GRADIENT_PROGRESS_PILL_BACKGROUND: '#36373e',
			GUILD_FOLDER_BACKGROUND: '#6c6f7c29',
			GUILD_NOTIFICATIONS_BOTTOM_SHEET_PILL_BACKGROUND: '#1e1f22',
			GUILD_PROFILE_BANNER_BACKGROUND_DEFAULT: '#000000',
			CHANNEL_BACKGROUND_DEFAULT: '#000000', // colours the message-list background
			CHANNEL_ICON: '#818491', // colours channel icons for read channels and Channels & Roles
			CHANNELS_DEFAULT: '#9597a3',
			CHANNELTEXTAREA_BACKGROUND: '#131318',
			CHAT_BANNER_BG: '#000000', // colours the add-channel banner surface
			CHAT_BORDER: '#1c1d23',
			CHAT_INPUT_ACTION_BUTTON_BACKGROUND: '#bcc1fa1a',
			CHAT_INPUT_ACTION_BUTTON_ICON_DEFAULT_TINT: '#dddee1', // colours the attachment, gift and microphone icons
			CHAT_INPUT_ACTION_ICON_ACTIVE_TINT: '#7984f5',
			CHAT_INPUT_BACKGROUND: '#bcc1fa1a',
			CHAT_INPUT_ICON_DEFAULT_TINT: '#c7c8ce', // colours the emoji-picker toggle in the composer
			CHAT_INPUT_SEND_BUTTON_ACTIVE_BACKGROUND: '#5865f2', // colours the send button when a message draft is present
			CHAT_INPUT_SEND_BUTTON_ICON_ACTIVE_TINT: '#ffffff', // colours the send arrow when a message draft is present
			CHECKBOX_BACKGROUND_DEFAULT: '#00000000', // colours the fill of unchecked checkboxes
			CHECKBOX_BACKGROUND_SELECTED_DEFAULT: '#5865f2', // colours the fill of checked checkboxes
			CHECKBOX_BORDER_DEFAULT: '#c7c8ce', // colours the outline of unchecked checkboxes
			CHECKBOX_BORDER_SELECTED_DEFAULT: '#5865f2', // colours the outline of checked checkboxes
			CHECKBOX_ICON_ACTIVE: '#ffffff', // colours the check mark inside checked checkboxes
			ICON_DEFAULT: '#dddee1', // colours the speaker glyph in the server activity indicator
			ICON_FEEDBACK_CRITICAL: '#f23f43', // colours the feedback icon of a critical toast
			ICON_FEEDBACK_INFO: '#00aafc',
			ICON_FEEDBACK_NOTIFICATION: '#f23f43',
			ICON_FEEDBACK_POSITIVE: '#2dc771', // colours the feedback icon of a success toast
			ICON_FEEDBACK_WARNING: '#f0b232',
			ICON_MUTED: '#5b5e6a', // colours the emoji sheet handle
			ICON_OVERLAY_DARK: '#000000',
			ICON_OVERLAY_LIGHT: '#ffffff',
			ICON_STATUS_DND: '#f23f43',
			ICON_STATUS_IDLE: '#f0b232',
			ICON_STATUS_OFFLINE: '#9597a3',
			ICON_STATUS_ONLINE: '#23a55a',
			ICON_STRONG: '#d3d5d9', // colours the channel-type icon beside the title
			ICON_SUBTLE: '#9597a3', // colours the back and search icons in this header
			ICON_TRANSPARENT: '#00000000', // colours the transparent backgrounds of unselected categories
			ICON_VOICE_CONNECTED: '#26b968', // listening icon at the top right of activity cards
			ICON_VOICE_DISCONNECTED: '#fa777b',
			ICON_VOICE_MUTED: '#f23f43',
			ICON_VOICE_SPEAKING: '#26b968',
			INLINENOTICE_BORDER_CRITICAL: '#d22d3999',
			INLINENOTICE_BORDER_INFO: '#0074e399',
			INLINENOTICE_BORDER_POSITIVE: '#00854599',
			INLINENOTICE_BORDER_WARNING: '#f8a300b8',
			INPUT_BACKGROUND_DEFAULT: '#bcc1fa1a', // fills the Settings search field, password inputs, and...
			INPUT_BORDER_ACTIVE: '#6c6f7c3d', // colours the outline of a focused text input
			INPUT_BORDER_DEFAULT: '#6c6f7c52', // outlines the Settings search field, password inputs, and...
			INPUT_BORDER_ERROR_DEFAULT: '#fa777b', // colours the outline of inputs in an error state
			INPUT_ICON_DEFAULT: '#dddee1', // colours the magnifying-glass icon in the Settings search...
			INPUT_PLACEHOLDER_TEXT_DEFAULT: '#9597a3', // colours the placeholder text inside the empty Settings...
			INPUT_TEXT_DEFAULT: '#dddee1',
			INPUT_TEXT_ERROR_DEFAULT: '#dddee1',
			INTERACTIVE_ACCENT_BACKGROUND_ACTIVE: '#3a48a3',
			INTERACTIVE_ACCENT_BACKGROUND_DEFAULT: '#6c6f7c1f',
			INTERACTIVE_ACCENT_BACKGROUND_SELECTED: '#5865f2',
			INTERACTIVE_BACKGROUND_ACTIVE: '#4d505b7a', // colours the selected emoji-category highlight
			INTERACTIVE_BACKGROUND_HOVER: '#4d505b4d',
			INTERACTIVE_BACKGROUND_SELECTED: '#4d505b99',
			INTERACTIVE_ICON_ACTIVE: '#e4e5e8',
			INTERACTIVE_ICON_DEFAULT: '#c7c8ce', // colours the category glyphs and backspace icon
			INTERACTIVE_ICON_HOVER: '#dddee1',
			INTERACTIVE_MUTED: '#4d505b',
			INTERACTIVE_TEXT_ACTIVE: '#e4e5e8', // colours unread channel icons and unread indicators
			INTERACTIVE_TEXT_DEFAULT: '#c7c8ce', // colours the Settings close control and row chevrons, and...
			INTERACTIVE_TEXT_HOVER: '#dddee1',
			KEYWORD_HIGHLIGHT_BACKGROUND: '#000000',
			LEGACY_ANDROID_BLUR_OVERLAY_DEFAULT: '#23242880',
			LEGACY_ANDROID_BLUR_OVERLAY_ULTRA_THIN: '#00000006',
			LEGACY_BLUR_FALLBACK_DEFAULT: '#232428f9',
			LEGACY_BLUR_FALLBACK_ULTRA_THIN: '#000000f2',
			MENTION_BACKGROUND: '#5865f280',
			MENTION_FOREGROUND: '#d4d7fc', // colours the text inside a rendered mention
			MESSAGE_AUTOMOD_BACKGROUND_DEFAULT: '#fa777b14',
			MESSAGE_AUTOMOD_BACKGROUND_HOVER: '#f23f431a',
			MESSAGE_BACKGROUND_HOVER: '#18191f',
			MESSAGE_HIGHLIGHT_BACKGROUND_DEFAULT: '#949cf714', // colours the message selected as your reply target
			MESSAGE_HIGHLIGHT_BACKGROUND_HOVER: '#949cf70f',
			MESSAGE_MENTIONED_BACKGROUND_DEFAULT: '#fcc14514', // colours the background of messages that mention you,...
			MESSAGE_MENTIONED_BACKGROUND_HOVER: '#f0b23214',
			MESSAGES_ITEM_CHANNEL_TEXT_DEFAULT: '#818491', // colours conversation names in the Messages list
			MOBILE_ACTIONSHEET_BACKGROUND: '#000000', // colours the Settings hub, Password page header, channel...
			MOBILE_ACTIONSHEET_GRADIENT_BACKGROUND_DEFAULT: '#000000', // colours the native message action sheet background
			MOBILE_ALERT_BACKGROUND_DEFAULT: '#000000', // colours the native alert dialog surface
			MOBILE_ANDROID_BUTTON_BACKGROUND_RIPPLE: '#ffffff12',
			MOBILE_BACKGROUND_SCRIM_OPAQUE: '#212229',
			MOBILE_COACHMARK_BACKGROUND_DEFAULT: '#212229',
			MOBILE_COACHMARK_BORDER_DEFAULT: '#212229',
			MOBILE_COMMAND_BAR_BACKGROUND: '#1e1f22',
			MOBILE_COMMAND_BAR_DIVIDER: '#111214',
			MOBILE_COMMAND_CATEGORIES_BACKGROUND: '#000000', // colours the command picker category bar
			MOBILE_EMBED_BACKGROUND_DEFAULT: '#131318',
			MOBILE_EMOJI_BUTTON_BACKGROUND: '#6c6f7c2e', // colours the quick-reaction button backgrounds
			MOBILE_EXPRESSION_PICKER_BACKGROUND_DEFAULT: '#000000', // colours the expression-picker surface behind the emoji grid
			MOBILE_FLOATING_ACCESSORY_BACKGROUND: '#131318', // colours the command suggestion panel background
			MOBILE_FLOATING_ACCESSORY_BORDER: '#6c6f7c24', // colours the outline around command suggestions
			MOBILE_FLOATINGBAR_BACKGROUND: '#212229', // colours the floating profile-bar surface
			MOBILE_FLOATINGBAR_BACKGROUND_HIGHER: '#212229',
			MOBILE_FLOATINGBAR_BACKGROUND_NAMEPLATE: '#212229', // colours the profile bar backing when a nameplate is active
			MOBILE_FLOATINGBAR_BACKGROUND_SCRIM: '#000000',
			MOBILE_GUILDBAR_ICON_BACKGROUND_DEFAULT: '#131318', // colours unselected server tiles in the rail
			MOBILE_GUILDBAR_ICON_DEFAULT: '#c7c8ce', // colours the Direct Messages and Favourites rail glyphs
			MOBILE_HEADER_BORDER: '#6c6f7c24',
			MOBILE_HEADER_ICON_DEFAULT: '#c7c8ce',
			MOBILE_CHANNEL_ITEM_BACKGROUND_SELECTED: '#6c6f7c29',
			MOBILE_CHAT_NEW_MESSAGE_BORDER: '#f23f4333', // colours the unread-message divider line
			MOBILE_CHAT_NEW_MESSAGE_TEXT: '#f23f43', // colours the unread-message count label
			MOBILE_CHATINPUT_BACKGROUND_ACTIVE: '#212229', // colours the focused message composer background
			MOBILE_CHATINPUT_BACKGROUND_DEFAULT: '#212229', // colours the message-composer surface
			MOBILE_CHATINPUT_BORDER_ACTIVE: '#6c6f7c24', // colours the outline of the focused message composer
			MOBILE_CHATINPUT_BORDER_DEFAULT: '#6c6f7c24', // colours the thin outline around the composer
			MOBILE_KEYBOARD_GAP_BACKGROUND: '#000000', // colours the channel bottom inset behind the keyboard area
			MOBILE_KEYBOARD_PANEL_BACKGROUND: '#000000',
			MOBILE_LEGACY_BUTTON_SECONDARY_BACKGROUND_DEFAULT: '#2c2d35',
			MOBILE_LEGACY_BUTTON_SECONDARY_BORDER_DEFAULT: '#5865f2',
			MOBILE_LEGACY_BUTTON_SECONDARY_TEXT_DEFAULT: '#ffffff',
			MOBILE_SEARCHBAR_GRADIENT_BACKGROUND: '#000000',
			MOBILE_SEGMENTED_CONTROL_BACKGROUND: '#bcc1fa1a', // colours the background behind the Family Centre tabs
			MOBILE_SEGMENTED_CONTROL_INDICATOR_BACKGROUND: '#2c2d35', // colours the selected tab indicator in Family Centre
			MOBILE_TEXT_HEADING_PRIMARY: '#ecedef', // colours the Settings title and the channel name in the...
			MOBILE_THREAD_EMBED_BACKGROUND: '#6c6f7c1f',
			MOBILE_TOAST_BACKGROUND_DEFAULT: '#212229', // colours the native New channel badge surface
			MOBILE_TYPING_INDICATOR_BACKGROUND_DEFAULT: '#000000',
			MOBILE_UNREADBAR_TEXT_DEFAULT: '#7984f5',
			MOBILE_VOICE_MESSAGE_RECORDING_SPINNER_COLOR: '#ffffff',
			MOBILE_VOICE_MESSAGE_RECORDING_WAVEFORM_BAR_BACKGROUND: '#ffffff',
			MOBILE_VOICE_PANEL_BACKGROUND: '#000000',
			MOBILE_VOICE_PANEL_BADGE_BACKGROUND: '#131318',
			MODAL_BACKGROUND: '#31323b',
			MODAL_FOOTER_BACKGROUND: '#2c2d35',
			NAVIGATOR_HEADER_TINT: '#ffffff',
			NOTICE_BACKGROUND_POSITIVE: '#001603',
			OVERLAY_BACKDROP_LIGHTBOX: '#000000eb',
			PANEL_BG: '#0f1014', // colours the server channel-list panel
			POLLS_NORMAL_IMAGE_BACKGROUND: '#232428',
			POLLS_VICTOR_FILL: '#23a55a33',
			POLLS_VOTED_FILL: '#5865f233',
			PREMIUM_NITRO_PINK_TEXT: '#c269c3',
			PROFILE_GRADIENT_NOTE_BACKGROUND: '#0000004d',
			PROFILE_GRADIENT_OVERLAY: '#00000099',
			PROFILE_GRADIENT_OVERLAY_SYNCED_WITH_USER_THEME: '#000000cc',
			PROFILE_GRADIENT_ROLE_PILL_BACKGROUND: '#23242880',
			PROFILE_GRADIENT_ROLE_PILL_BORDER: '#ffffff33',
			PROFILE_GRADIENT_SECTION_BOX: '#00000073',
			PROGRESSBAR_INDICATOR_BACKGROUND: '#5865f2',
			PROGRESSBAR_TRACK_BACKGROUND: '#6c6f7c2e',
			RADIO_BORDER_DEFAULT: '#c7c8ce', // colours the outlines of unselected radio controls
			REACTION_BACKGROUND_DEFAULT: '#6c6f7c2e', // colours the unselected forum reaction fill
			REACTION_BACKGROUND_REACTED_DEFAULT: '#5865f226',
			REACTION_BORDER_DEFAULT: '#6c6f7c3d', // colours the unselected forum reaction border
			REACTION_BORDER_REACTED_DEFAULT: '#4752c4',
			REACTION_TEXT_ACTIVE: '#e4e5e8',
			REACTION_TEXT_DEFAULT: '#c7c8ce',
			REACTION_TEXT_HOVER: '#dddee1',
			REACTION_TEXT_REACTED_DEFAULT: '#dee0fc',
			REDESIGN_ACTIVITY_CARD_BADGE_ICON: '#6c6f7c',
			REDESIGN_BUTTON_PREMIUM_PRIMARY_PINK_FOR_GRADIENT: '#ab5d8a',
			REDESIGN_BUTTON_PREMIUM_PRIMARY_PRESSED_BACKGROUND: '#0000001a', // colours the premium primary button fill while pressed
			REDESIGN_BUTTON_PREMIUM_PRIMARY_PURPLE_FOR_GRADIENT: '#8547c6', // colours the first stop of the premium primary button...
			REDESIGN_BUTTON_PREMIUM_PRIMARY_PURPLE_FOR_GRADIENT_2: '#b845c1', // colours the second stop of the premium primary button...
			REDESIGN_BUTTON_TERTIARY_BACKGROUND: '#bcc1fa1a', // colours tertiary toolbar button backgrounds
			REDESIGN_BUTTON_TERTIARY_PRESSED_BACKGROUND: '#6c6f7c33',
			REDESIGN_BUTTON_TERTIARY_PRESSED_TEXT: '#c7c8ce',
			REDESIGN_BUTTON_TERTIARY_TEXT: '#dddee1', // colours tertiary toolbar button icons
			REDESIGN_CHANNEL_NAME_MUTED_TEXT: '#818491', // colours read channel names and Channels & Roles text
			REDESIGN_CHANNEL_NAME_TEXT: '#ecedef', // colours unread channel names in the server list
			REDESIGN_CHAT_INPUT_BACKGROUND: '#bcc1fa1a',
			REDESIGN_IMAGE_BUTTON_PRESSED_BACKGROUND: '#00000014',
			REDESIGN_INPUT_CONTROL_ACTIVE_BG: '#2c2d35',
			REDESIGN_INPUT_CONTROL_SELECTED: '#5865f2', // fills selected radio controls and the active portion of...
			SHARE_CHAT_INPUT_BACKGROUND: '#bcc1fa1a',
			SLIDER_TRACK_BACKGROUND: '#3f4048', // colours the unfilled portion of the slider track
			SPINE_DEFAULT: '#2c2d35', // colours channel-list thread connectors and the vertical...
			SPOILER_HIDDEN_BACKGROUND: '#41434d', // colours the cover over hidden spoiler text
			SPOILER_REVEALED_BACKGROUND: '#6c6f7c29',
			STAGE_CARD_PILL_BG: '#0c0c10',
			STANDALONE_CHANNEL_CONTENT_BACKGROUND: '#000000', // colours the channel header and status-bar backdrop
			STANDALONE_CHANNEL_HEADER_BORDER: '#6c6f7c3d', // colours the divider below the channel header
			STATUS_DANGER: '#f23f43',
			STATUS_ONLINE: '#23a55a',
			STATUS_POSITIVE: '#23a55a', // colours the positive activity icon in the profile bar
			STATUS_POSITIVE_BACKGROUND: '#248045',
			STATUS_POSITIVE_TEXT: '#ffffff',
			STATUS_SPEAKING: '#23a55a',
			STATUS_WARNING: '#f0b232',
			STATUS_WARNING_BACKGROUND: '#f0b232',
			STATUS_WARNING_TEXT: '#000000',
			STEAM_REVIEW_TEXT_MIXED: '#e09000',
			STEAM_REVIEW_TEXT_NEGATIVE: '#e55455',
			STEAM_REVIEW_TEXT_POSITIVE: '#3286e9',
			SWITCH_BACKGROUND_DEFAULT: '#6c6f7c33', // colours the track fill of switches that are off
			SWITCH_BACKGROUND_SELECTED_DEFAULT: '#5865f2', // colours the track fill of switches that are on
			SWITCH_BORDER_DEFAULT: '#6c6f7c33', // colours the track outline of switches that are off
			SWITCH_BORDER_SELECTED_DEFAULT: '#6c6f7c33', // colours the track outline of switches that are on
			SWITCH_THUMB_BACKGROUND_DEFAULT: '#ffffff', // colours the thumb of switches that are off
			SWITCH_THUMB_BACKGROUND_SELECTED_DEFAULT: '#ffffff', // colours the thumb of switches that are on
			SWITCH_THUMB_ICON_ACTIVE: '#5865f2',
			SWITCH_THUMB_ICON_DEFAULT: '#000000',
			TAB_BAR_BACKGROUND: '#131318',
			TAB_LABEL_TEXT_DEFAULT: '#c7c8ce',
			TAB_LABEL_TEXT_FOCUSED: '#e4e5e8',
			TABLEROW_BACKGROUND_DEFAULT: '#131318', // colours the default plugin-card background and member...
			TABLEROW_BACKGROUND_PRESSED: '#0c0c10',
			TABLEROW_ICON_COLOR_DEFAULT: '#c7c8ce', // colours the leading icons in Settings rows
			TEXT_BRAND: '#7984f5', // colours the improved update heading and divider
			TEXT_CODE: '#d4d5d8',
			TEXT_DEFAULT: '#dddee1', // colours the Boost Goal text, count and chevron
			TEXT_FEEDBACK_CRITICAL: '#fa777b', // colours error messages, their icon and required-field...
			TEXT_FEEDBACK_INFO: '#2eb6ff',
			TEXT_FEEDBACK_POSITIVE: '#2dc771', // colours the added update heading and divider
			TEXT_FEEDBACK_WARNING: '#f0b232', // colours the in progress update heading and divider
			TEXT_LINK: '#3c8ceb', // colours the Learn more link in the Family Centre...
			TEXT_MUTED: '#818491', // colours trailing Settings details, the chat composer...
			TEXT_OVERLAY_DARK: '#000000',
			TEXT_OVERLAY_LIGHT: '#ffffff', // colours the Join Voice button label
			TEXT_STATUS_DND: '#f23f43',
			TEXT_STATUS_IDLE: '#f0b232',
			TEXT_STATUS_OFFLINE: '#9597a3',
			TEXT_STATUS_ONLINE: '#23a55a', // colours the online-status dot beside the member count
			TEXT_STRONG: '#dddee1', // colours primary Settings row labels
			TEXT_SUBTLE: '#a8aab4', // colours Settings section headings, the chat online...
			TEXT_VOICE_CONNECTED: '#26b968',
			TEXT_VOICE_DISCONNECTED: '#f85b5f',
			TEXT_VOICE_SPEAKING: '#26b968',
			THEME_LOCKED_BLUR_FALLBACK: '#1e1f22f5',
			THREAD_CHANNEL_SPINE: '#4d505b',
			USER_PROFILE_ABOUT_ME_HEADING_TEXT: '#dddee1', // section headings on profiles, like "Bio"
			USER_PROFILE_CONTAINER_BACKGROUND: '#131318',
			USER_PROFILE_GRADIENT_BACKGROUND: '#000000', // your profile (the You page) background when you have no...
			VOICE_CHANNEL_USER_LIMIT_ACCENT_BACKGROUND: '#000000',
			VOICE_CHANNEL_USER_LIMIT_BACKGROUND: '#000000',
			VOICE_CHANNEL_USER_LIMIT_ICON: '#9597a3',
			VOICE_CHANNEL_USER_LIMIT_TEXT: '#9597a3',
			VOICE_VIDEO_VIDEO_TILE_BACKGROUND: '#2c2d3566',
			VOICE_VIDEO_VIDEO_TILE_BLUR_FALLBACK: '#1e1f227a',
			WHITE: '#ffffff', // colours selected server initials and the digits on...
		},
		midnight: {
			ACTIVITY_TIMEBAR_PROGRESS_BACKGROUND: '#e4e5e8',
			ANDROID_NAVIGATION_BAR_BACKGROUND: '#0f1014',
			ANDROID_NAVIGATION_SCRIM_BACKGROUND: '#0f101480', // colours the navigation strip while the picker is open
			APP_FRAME_BORDER: '#6c6f7c3d', // outlines the server panel
			APP_MESSAGE_EMBED_SECONDARY_TEXT: '#ffffffb3',
			BACKGROUND_ACCENT: '#2c2d35',
			BACKGROUND_APP_LAUNCHER_CARD_DEFAULT: '#131318',
			BACKGROUND_APP_LAUNCHER_ROW_DEFAULT: '#131318',
			BACKGROUND_BASE_LOW: '#000000', // colours the Inbox header and list, the Username and...
			BACKGROUND_BASE_LOWER: '#000000', // colours the fades behind the server profile bar and...
			BACKGROUND_BASE_LOWEST: '#000000', // colours the outer app canvas behind the server rail and...
			BACKGROUND_BRAND: '#5865f2', // colours the selected Messages button in the server sidebar
			BACKGROUND_CODE: '#5865f214', // colours inline code and fenced-code backgrounds
			BACKGROUND_FEEDBACK_CRITICAL: '#da373c',
			BACKGROUND_FEEDBACK_INFO: '#0074e314',
			BACKGROUND_FEEDBACK_NOTIFICATION: '#f23f43', // fills direct-mention count pills and the notification...
			BACKGROUND_FEEDBACK_POSITIVE: '#00854514',
			BACKGROUND_FEEDBACK_WARNING: '#f0b2321a',
			BACKGROUND_MOD_MUTED: '#6c6f7c29', // colours the floating sheet drag handle
			BACKGROUND_MOD_NORMAL: '#6c6f7c33', // colours the Boost Goal pill background
			BACKGROUND_MOD_STRONG: '#6c6f7c2e', // fills lower-priority mention count pills and the...
			BACKGROUND_MOD_SUBTLE: '#6c6f7c1f', // colours the highlighted context-menu action
			BACKGROUND_SCRIM: '#212229bf', // dims the area behind bottom sheets, including the server...
			BACKGROUND_SCRIM_LIGHTBOX: '#000000eb',
			BACKGROUND_SECONDARY_ALT: '#2c2d35',
			BACKGROUND_SURFACE_HIGH: '#131318', // fills raised cards and the ring around the unread Pinned...
			BACKGROUND_SURFACE_HIGHEST: '#212229', // colours the default toast surface
			BACKGROUND_TILE_GRADIENT_PINK_END: '#6600664d',
			BACKGROUND_TILE_GRADIENT_PINK_START: '#b3269c4d',
			BACKGROUND_VOICE_MUTED: '#ffffff', // colours the muted microphone button background
			BADGE_NOTIFICATION_BACKGROUND: '#f23f43', // colours the notification badge fill
			BG_SURFACE_RAISED: '#131318',
			BLACK: '#000000',
			BLUR_FALLBACK: '#212229f5',
			BLUR_FALLBACK_PRESSED: '#1c1d23f5',
			BORDER_FEEDBACK_CRITICAL: '#fa777b',
			BORDER_FEEDBACK_INFO: '#2eb6ff',
			BORDER_FEEDBACK_POSITIVE: '#2dc771',
			BORDER_FEEDBACK_WARNING: '#f0b232',
			BORDER_FOCUS: '#00aafc',
			BORDER_MUTED: '#6c6f7c14', // outlines the floating profile bar
			BORDER_NORMAL: '#97979f3d', // colours the default toast border
			BORDER_STRONG: '#6c6f7c3d', // colours the strong outline of a native Card
			BORDER_SUBTLE: '#6c6f7c24', // colours Settings row separators, the Inbox header...
			BORDER_VOICE_MUTED: '#ffffff',
			BUTTON_DANGER_BACKGROUND_DISABLED: '#da373c',
			BUTTON_OUTLINE_BRAND_BACKGROUND_HOVER: '#5865f2',
			BUTTON_OUTLINE_BRAND_BORDER_ACTIVE: '#4752c4',
			BUTTON_OUTLINE_PRIMARY_TEXT: '#ffffff',
			CARD_BACKGROUND_DEFAULT: '#131318',
			CARD_BORDER_DEFAULT: '#6c6f7c24',
			CARD_MUTED_BG: '#6c6f7c29', // colours grouped Settings and action-sheet rows, and...
			CARD_MUTED_PRESSED_BG: '#6c6f7c1f',
			CARD_PRIMARY_PRESSED_BG: '#0c0c10',
			CARD_SECONDARY_BACKGROUND_ACTIVE: '#08080b',
			CARD_SECONDARY_BACKGROUND_DEFAULT: '#0c0c10', // colours the surface of a native secondary Card
			CARD_SECONDARY_BG: '#0c0c10',
			CARD_SECONDARY_PRESSED_BG: '#08080b',
			CONTENT_INVENTORY_OVERLAY_TEXT_PRIMARY: '#ffffffd9',
			CONTENT_INVENTORY_OVERLAY_TEXT_SECONDARY: '#ffffffb3',
			CONTEXT_MENU_BACKDROP_BACKGROUND: '#000000b3',
			CONTROL_BRAND_FOREGROUND: '#949cf7',
			CONTROL_BRAND_FOREGROUND_NEW: '#949cf7',
			CONTROL_CONNECTED_BACKGROUND_ACTIVE: '#1f703c', // colours the connected button fill while it is held down
			CONTROL_CONNECTED_BACKGROUND_DEFAULT: '#248045', // colours the fill of active buttons
			CONTROL_CONNECTED_BORDER_ACTIVE: '#1f703c', // colours the connected button border while it is held down
			CONTROL_CONNECTED_BORDER_DEFAULT: '#23a55a', // colours the outline of active buttons
			CONTROL_CONNECTED_TEXT_DEFAULT: '#ffffff', // colours the label text of active buttons
			CONTROL_CRITICAL_PRIMARY_BACKGROUND_ACTIVE: '#bb3033', // colours the destructive button fill while it is held down
			CONTROL_CRITICAL_PRIMARY_BACKGROUND_DEFAULT: '#da373c', // colours the fill of destructive buttons
			CONTROL_CRITICAL_PRIMARY_BORDER_ACTIVE: '#bb3033', // colours the destructive button border while it is held down
			CONTROL_CRITICAL_PRIMARY_BORDER_DEFAULT: '#da373c', // colours the outline of destructive buttons
			CONTROL_CRITICAL_PRIMARY_TEXT_DEFAULT: '#ffffff', // colours the label text of destructive buttons
			CONTROL_CRITICAL_SECONDARY_BACKGROUND_ACTIVE: '#6c6f7c2e', // colours the held critical secondary button fill
			CONTROL_CRITICAL_SECONDARY_BACKGROUND_DEFAULT: '#6c6f7c1f', // colours the critical secondary button fill
			CONTROL_CRITICAL_SECONDARY_BORDER_ACTIVE: '#6c6f7c14', // colours the held critical secondary button outline
			CONTROL_CRITICAL_SECONDARY_BORDER_DEFAULT: '#6c6f7c14', // colours the critical secondary button outline
			CONTROL_CRITICAL_SECONDARY_TEXT_DEFAULT: '#fa777b', // colours the critical secondary button label
			CONTROL_EXPRESSIVE_BACKGROUND_DEFAULT: '#ffffff',
			CONTROL_EXPRESSIVE_TEXT_DEFAULT: '#000000', // colours the label on an expressive button
			CONTROL_ICON_ONLY_BACKGROUND_ACTIVE: '#6c6f7c2e', // colours the held icon-only button background
			CONTROL_ICON_ONLY_ICON_ACTIVE: '#d3d5d9',
			CONTROL_ICON_ONLY_ICON_DEFAULT: '#9597a3', // colours the icon-only button glyph
			CONTROL_OVERLAY_PRIMARY_BACKGROUND_ACTIVE: '#dddee1', // colours the premium secondary button fill while pressed
			CONTROL_OVERLAY_PRIMARY_BACKGROUND_DEFAULT: '#ffffff', // colours the experimental premium secondary button background
			CONTROL_OVERLAY_PRIMARY_BORDER_DEFAULT: '#ffffff',
			CONTROL_OVERLAY_PRIMARY_TEXT_DEFAULT: '#0c0c10', // colours the label text of primary overlay buttons
			CONTROL_OVERLAY_SECONDARY_BACKGROUND_ACTIVE: '#000000a3', // fills the secondary overlay button while pressed
			CONTROL_OVERLAY_SECONDARY_BACKGROUND_DEFAULT: '#0000008a', // colours the fill of secondary overlay buttons
			CONTROL_OVERLAY_SECONDARY_BORDER_DEFAULT: '#0000008a',
			CONTROL_OVERLAY_SECONDARY_TEXT_DEFAULT: '#ffffff', // colours the label text of secondary overlay buttons
			CONTROL_PRIMARY_BACKGROUND_ACTIVE: '#4752c4',
			CONTROL_PRIMARY_BACKGROUND_DEFAULT: '#5865f2', // colours the fill of primary buttons
			CONTROL_PRIMARY_BORDER_ACTIVE: '#4752c4', // outlines the primary button while it is held down
			CONTROL_PRIMARY_BORDER_DEFAULT: '#5865f2', // colours the outline of primary buttons
			CONTROL_PRIMARY_TEXT_DEFAULT: '#ffffff', // colours the label text of primary buttons
			CONTROL_SECONDARY_BACKGROUND_ACTIVE: '#383a43', // colours the secondary button fill while it is held down
			CONTROL_SECONDARY_BACKGROUND_DEFAULT: '#2c2d35', // colours the fill of secondary and tertiary buttons
			CONTROL_SECONDARY_BORDER_ACTIVE: '#6c6f7c14', // colours the secondary button border while it is held down
			CONTROL_SECONDARY_BORDER_DEFAULT: '#6c6f7c24', // colours the outline of secondary and tertiary buttons
			CONTROL_SECONDARY_TEXT_DEFAULT: '#dddee1', // colours the label text of secondary and tertiary buttons
			CUSTOM_STATUS_BUBBLE_BG: '#212229',
			DATEPICKER_RANGE_BACKGROUND_DEFAULT: '#5865f266',
			DATEPICKER_RANGE_BACKGROUND_HOVER: '#5865f299',
			EMBED_BACKGROUND: '#131318', // colours V2 container backgrounds
			EMBED_BACKGROUND_ALTERNATE: '#131318',
			EXPRESSIVE_GRADIENT_BLUE_END: '#161a8a40',
			EXPRESSIVE_GRADIENT_BLUE_START: '#5865f240',
			EXPRESSIVE_GRADIENT_GREEN_END: '#00663840',
			EXPRESSIVE_GRADIENT_GREEN_START: '#21bb6340',
			EXPRESSIVE_GRADIENT_NITRO_GREEN_END: '#1414cb4d',
			EXPRESSIVE_GRADIENT_NITRO_GREEN_START: '#21bb634d',
			EXPRESSIVE_GRADIENT_NITRO_PINK_END: '#1414cb4d',
			EXPRESSIVE_GRADIENT_NITRO_PINK_START: '#8c13814d',
			EXPRESSIVE_GRADIENT_PINK_END: '#66006640',
			EXPRESSIVE_GRADIENT_PINK_START: '#b3269c40',
			EXPRESSIVE_GRADIENT_PURPLE_END: '#3e168940',
			EXPRESSIVE_GRADIENT_PURPLE_START: '#a056f240',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_BRONZE_END: '#d93d094d',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_BRONZE_START: '#fe92424d',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_DIAMOND_END: '#612caf4d',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_DIAMOND_START: '#a056f24d',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_EMERALD_END: '#108e4d4d',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_EMERALD_START: '#35ed7e4d',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_GOLD_END: '#fcb0144d',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_GOLD_START: '#f3ba2f4d',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_OPAL_END: '#0074e34d',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_OPAL_START: '#4cb5bf4d',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_PLATINUM_END: '#006b754d',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_PLATINUM_START: '#79cdd64d',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_RUBY_END: '#6206154d',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_RUBY_START: '#de464a4d',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_SILVER_END: '#43434c4d',
			EXPRESSIVE_GRADIENT_TENURE_BADGE_SILVER_START: '#d4d5d84d',
			GRADIENT_PROGRESS_PILL_BACKGROUND: '#36373e',
			GUILD_FOLDER_BACKGROUND: '#6c6f7c29',
			GUILD_NOTIFICATIONS_BOTTOM_SHEET_PILL_BACKGROUND: '#1e1f22',
			GUILD_PROFILE_BANNER_BACKGROUND_DEFAULT: '#000000',
			CHANNEL_BACKGROUND_DEFAULT: '#000000', // colours the message-list background
			CHANNEL_ICON: '#818491', // colours channel icons for read channels and Channels & Roles
			CHANNELS_DEFAULT: '#9597a3',
			CHANNELTEXTAREA_BACKGROUND: '#131318',
			CHAT_BANNER_BG: '#000000', // colours the add-channel banner surface
			CHAT_BORDER: '#1c1d23',
			CHAT_INPUT_ACTION_BUTTON_BACKGROUND: '#bcc1fa1a',
			CHAT_INPUT_ACTION_BUTTON_ICON_DEFAULT_TINT: '#dddee1', // colours the attachment, gift and microphone icons
			CHAT_INPUT_ACTION_ICON_ACTIVE_TINT: '#7984f5',
			CHAT_INPUT_BACKGROUND: '#bcc1fa1a',
			CHAT_INPUT_ICON_DEFAULT_TINT: '#c7c8ce', // colours the emoji-picker toggle in the composer
			CHAT_INPUT_SEND_BUTTON_ACTIVE_BACKGROUND: '#5865f2', // colours the send button when a message draft is present
			CHAT_INPUT_SEND_BUTTON_ICON_ACTIVE_TINT: '#ffffff', // colours the send arrow when a message draft is present
			CHECKBOX_BACKGROUND_DEFAULT: '#00000000', // colours the fill of unchecked checkboxes
			CHECKBOX_BACKGROUND_SELECTED_DEFAULT: '#5865f2', // colours the fill of checked checkboxes
			CHECKBOX_BORDER_DEFAULT: '#c7c8ce', // colours the outline of unchecked checkboxes
			CHECKBOX_BORDER_SELECTED_DEFAULT: '#5865f2', // colours the outline of checked checkboxes
			CHECKBOX_ICON_ACTIVE: '#ffffff', // colours the check mark inside checked checkboxes
			ICON_DEFAULT: '#dddee1', // colours the speaker glyph in the server activity indicator
			ICON_FEEDBACK_CRITICAL: '#f23f43', // colours the feedback icon of a critical toast
			ICON_FEEDBACK_INFO: '#00aafc',
			ICON_FEEDBACK_NOTIFICATION: '#f23f43',
			ICON_FEEDBACK_POSITIVE: '#2dc771', // colours the feedback icon of a success toast
			ICON_FEEDBACK_WARNING: '#f0b232',
			ICON_MUTED: '#5b5e6a', // colours the emoji sheet handle
			ICON_OVERLAY_DARK: '#000000',
			ICON_OVERLAY_LIGHT: '#ffffff',
			ICON_STATUS_DND: '#f23f43',
			ICON_STATUS_IDLE: '#f0b232',
			ICON_STATUS_OFFLINE: '#9597a3',
			ICON_STATUS_ONLINE: '#23a55a',
			ICON_STRONG: '#d3d5d9', // colours the channel-type icon beside the title
			ICON_SUBTLE: '#9597a3', // colours the back and search icons in this header
			ICON_TRANSPARENT: '#00000000', // colours the transparent backgrounds of unselected categories
			ICON_VOICE_CONNECTED: '#26b968', // listening icon at the top right of activity cards
			ICON_VOICE_DISCONNECTED: '#fa777b',
			ICON_VOICE_MUTED: '#f23f43',
			ICON_VOICE_SPEAKING: '#26b968',
			INLINENOTICE_BORDER_CRITICAL: '#d22d3999',
			INLINENOTICE_BORDER_INFO: '#0074e399',
			INLINENOTICE_BORDER_POSITIVE: '#00854599',
			INLINENOTICE_BORDER_WARNING: '#f8a300b8',
			INPUT_BACKGROUND_DEFAULT: '#bcc1fa1a', // fills the Settings search field, password inputs, and...
			INPUT_BORDER_ACTIVE: '#6c6f7c3d', // colours the outline of a focused text input
			INPUT_BORDER_DEFAULT: '#6c6f7c52', // outlines the Settings search field, password inputs, and...
			INPUT_BORDER_ERROR_DEFAULT: '#fa777b', // colours the outline of inputs in an error state
			INPUT_ICON_DEFAULT: '#dddee1', // colours the magnifying-glass icon in the Settings search...
			INPUT_PLACEHOLDER_TEXT_DEFAULT: '#9597a3', // colours the placeholder text inside the empty Settings...
			INPUT_TEXT_DEFAULT: '#dddee1',
			INPUT_TEXT_ERROR_DEFAULT: '#dddee1',
			INTERACTIVE_ACCENT_BACKGROUND_ACTIVE: '#3a48a3',
			INTERACTIVE_ACCENT_BACKGROUND_DEFAULT: '#6c6f7c1f',
			INTERACTIVE_ACCENT_BACKGROUND_SELECTED: '#5865f2',
			INTERACTIVE_BACKGROUND_ACTIVE: '#4d505b7a', // colours the selected emoji-category highlight
			INTERACTIVE_BACKGROUND_HOVER: '#4d505b4d',
			INTERACTIVE_BACKGROUND_SELECTED: '#4d505b99',
			INTERACTIVE_ICON_ACTIVE: '#e4e5e8',
			INTERACTIVE_ICON_DEFAULT: '#c7c8ce', // colours the category glyphs and backspace icon
			INTERACTIVE_ICON_HOVER: '#dddee1',
			INTERACTIVE_MUTED: '#4d505b',
			INTERACTIVE_TEXT_ACTIVE: '#e4e5e8', // colours unread channel icons and unread indicators
			INTERACTIVE_TEXT_DEFAULT: '#c7c8ce', // colours the Settings close control and row chevrons, and...
			INTERACTIVE_TEXT_HOVER: '#dddee1',
			KEYWORD_HIGHLIGHT_BACKGROUND: '#000000',
			LEGACY_ANDROID_BLUR_OVERLAY_DEFAULT: '#23242880',
			LEGACY_ANDROID_BLUR_OVERLAY_ULTRA_THIN: '#00000006',
			LEGACY_BLUR_FALLBACK_DEFAULT: '#232428f9',
			LEGACY_BLUR_FALLBACK_ULTRA_THIN: '#000000f2',
			MENTION_BACKGROUND: '#5865f280',
			MENTION_FOREGROUND: '#d4d7fc', // colours the text inside a rendered mention
			MESSAGE_AUTOMOD_BACKGROUND_DEFAULT: '#fa777b14',
			MESSAGE_AUTOMOD_BACKGROUND_HOVER: '#f23f431a',
			MESSAGE_BACKGROUND_HOVER: '#18191f',
			MESSAGE_HIGHLIGHT_BACKGROUND_DEFAULT: '#949cf714', // colours the message selected as your reply target
			MESSAGE_HIGHLIGHT_BACKGROUND_HOVER: '#949cf70f',
			MESSAGE_MENTIONED_BACKGROUND_DEFAULT: '#fcc14514', // colours the background of messages that mention you,...
			MESSAGE_MENTIONED_BACKGROUND_HOVER: '#f0b23214',
			MESSAGES_ITEM_CHANNEL_TEXT_DEFAULT: '#818491', // colours conversation names in the Messages list
			MOBILE_ACTIONSHEET_BACKGROUND: '#000000', // colours the Settings hub, Password page header, channel...
			MOBILE_ACTIONSHEET_GRADIENT_BACKGROUND_DEFAULT: '#000000', // colours the native message action sheet background
			MOBILE_ALERT_BACKGROUND_DEFAULT: '#000000', // colours the native alert dialog surface
			MOBILE_ANDROID_BUTTON_BACKGROUND_RIPPLE: '#ffffff12',
			MOBILE_BACKGROUND_SCRIM_OPAQUE: '#212229',
			MOBILE_COACHMARK_BACKGROUND_DEFAULT: '#212229',
			MOBILE_COACHMARK_BORDER_DEFAULT: '#212229',
			MOBILE_COMMAND_BAR_BACKGROUND: '#1e1f22',
			MOBILE_COMMAND_BAR_DIVIDER: '#111214',
			MOBILE_COMMAND_CATEGORIES_BACKGROUND: '#000000', // colours the command picker category bar
			MOBILE_EMBED_BACKGROUND_DEFAULT: '#131318',
			MOBILE_EMOJI_BUTTON_BACKGROUND: '#6c6f7c2e', // colours the quick-reaction button backgrounds
			MOBILE_EXPRESSION_PICKER_BACKGROUND_DEFAULT: '#000000', // colours the expression-picker surface behind the emoji grid
			MOBILE_FLOATING_ACCESSORY_BACKGROUND: '#131318', // colours the command suggestion panel background
			MOBILE_FLOATING_ACCESSORY_BORDER: '#6c6f7c24', // colours the outline around command suggestions
			MOBILE_FLOATINGBAR_BACKGROUND: '#212229', // colours the floating profile-bar surface
			MOBILE_FLOATINGBAR_BACKGROUND_HIGHER: '#212229',
			MOBILE_FLOATINGBAR_BACKGROUND_NAMEPLATE: '#212229', // colours the profile bar backing when a nameplate is active
			MOBILE_FLOATINGBAR_BACKGROUND_SCRIM: '#000000',
			MOBILE_GUILDBAR_ICON_BACKGROUND_DEFAULT: '#131318', // colours unselected server tiles in the rail
			MOBILE_GUILDBAR_ICON_DEFAULT: '#c7c8ce', // colours the Direct Messages and Favourites rail glyphs
			MOBILE_HEADER_BORDER: '#6c6f7c24',
			MOBILE_HEADER_ICON_DEFAULT: '#c7c8ce',
			MOBILE_CHANNEL_ITEM_BACKGROUND_SELECTED: '#6c6f7c29',
			MOBILE_CHAT_NEW_MESSAGE_BORDER: '#f23f4333', // colours the unread-message divider line
			MOBILE_CHAT_NEW_MESSAGE_TEXT: '#f23f43', // colours the unread-message count label
			MOBILE_CHATINPUT_BACKGROUND_ACTIVE: '#212229', // colours the focused message composer background
			MOBILE_CHATINPUT_BACKGROUND_DEFAULT: '#212229', // colours the message-composer surface
			MOBILE_CHATINPUT_BORDER_ACTIVE: '#6c6f7c24', // colours the outline of the focused message composer
			MOBILE_CHATINPUT_BORDER_DEFAULT: '#6c6f7c24', // colours the thin outline around the composer
			MOBILE_KEYBOARD_GAP_BACKGROUND: '#000000', // colours the channel bottom inset behind the keyboard area
			MOBILE_KEYBOARD_PANEL_BACKGROUND: '#000000',
			MOBILE_LEGACY_BUTTON_SECONDARY_BACKGROUND_DEFAULT: '#2c2d35',
			MOBILE_LEGACY_BUTTON_SECONDARY_BORDER_DEFAULT: '#5865f2',
			MOBILE_LEGACY_BUTTON_SECONDARY_TEXT_DEFAULT: '#ffffff',
			MOBILE_SEARCHBAR_GRADIENT_BACKGROUND: '#000000',
			MOBILE_SEGMENTED_CONTROL_BACKGROUND: '#bcc1fa1a', // colours the background behind the Family Centre tabs
			MOBILE_SEGMENTED_CONTROL_INDICATOR_BACKGROUND: '#2c2d35', // colours the selected tab indicator in Family Centre
			MOBILE_TEXT_HEADING_PRIMARY: '#ecedef', // colours the Settings title and the channel name in the...
			MOBILE_THREAD_EMBED_BACKGROUND: '#6c6f7c1f',
			MOBILE_TOAST_BACKGROUND_DEFAULT: '#212229', // colours the native New channel badge surface
			MOBILE_TYPING_INDICATOR_BACKGROUND_DEFAULT: '#000000',
			MOBILE_UNREADBAR_TEXT_DEFAULT: '#7984f5',
			MOBILE_VOICE_MESSAGE_RECORDING_SPINNER_COLOR: '#ffffff',
			MOBILE_VOICE_MESSAGE_RECORDING_WAVEFORM_BAR_BACKGROUND: '#ffffff',
			MOBILE_VOICE_PANEL_BACKGROUND: '#000000',
			MOBILE_VOICE_PANEL_BADGE_BACKGROUND: '#131318',
			MODAL_BACKGROUND: '#31323b',
			MODAL_FOOTER_BACKGROUND: '#2c2d35',
			NAVIGATOR_HEADER_TINT: '#ffffff',
			NOTICE_BACKGROUND_POSITIVE: '#001603',
			OVERLAY_BACKDROP_LIGHTBOX: '#000000eb',
			PANEL_BG: '#0f1014', // colours the server channel-list panel
			POLLS_NORMAL_IMAGE_BACKGROUND: '#232428',
			POLLS_VICTOR_FILL: '#23a55a33',
			POLLS_VOTED_FILL: '#5865f233',
			PREMIUM_NITRO_PINK_TEXT: '#c269c3',
			PROFILE_GRADIENT_NOTE_BACKGROUND: '#0000004d',
			PROFILE_GRADIENT_OVERLAY: '#00000099',
			PROFILE_GRADIENT_OVERLAY_SYNCED_WITH_USER_THEME: '#000000cc',
			PROFILE_GRADIENT_ROLE_PILL_BACKGROUND: '#23242880',
			PROFILE_GRADIENT_ROLE_PILL_BORDER: '#ffffff33',
			PROFILE_GRADIENT_SECTION_BOX: '#00000073',
			PROGRESSBAR_INDICATOR_BACKGROUND: '#5865f2',
			PROGRESSBAR_TRACK_BACKGROUND: '#6c6f7c2e',
			RADIO_BORDER_DEFAULT: '#c7c8ce', // colours the outlines of unselected radio controls
			REACTION_BACKGROUND_DEFAULT: '#6c6f7c2e', // colours the unselected forum reaction fill
			REACTION_BACKGROUND_REACTED_DEFAULT: '#5865f226',
			REACTION_BORDER_DEFAULT: '#6c6f7c3d', // colours the unselected forum reaction border
			REACTION_BORDER_REACTED_DEFAULT: '#4752c4',
			REACTION_TEXT_ACTIVE: '#e4e5e8',
			REACTION_TEXT_DEFAULT: '#c7c8ce',
			REACTION_TEXT_HOVER: '#dddee1',
			REACTION_TEXT_REACTED_DEFAULT: '#dee0fc',
			REDESIGN_ACTIVITY_CARD_BADGE_ICON: '#6c6f7c',
			REDESIGN_BUTTON_PREMIUM_PRIMARY_PINK_FOR_GRADIENT: '#ab5d8a',
			REDESIGN_BUTTON_PREMIUM_PRIMARY_PRESSED_BACKGROUND: '#0000001a', // colours the premium primary button fill while pressed
			REDESIGN_BUTTON_PREMIUM_PRIMARY_PURPLE_FOR_GRADIENT: '#8547c6', // colours the first stop of the premium primary button...
			REDESIGN_BUTTON_PREMIUM_PRIMARY_PURPLE_FOR_GRADIENT_2: '#b845c1', // colours the second stop of the premium primary button...
			REDESIGN_BUTTON_TERTIARY_BACKGROUND: '#bcc1fa1a', // colours tertiary toolbar button backgrounds
			REDESIGN_BUTTON_TERTIARY_PRESSED_BACKGROUND: '#6c6f7c33',
			REDESIGN_BUTTON_TERTIARY_PRESSED_TEXT: '#c7c8ce',
			REDESIGN_BUTTON_TERTIARY_TEXT: '#dddee1', // colours tertiary toolbar button icons
			REDESIGN_CHANNEL_NAME_MUTED_TEXT: '#818491', // colours read channel names and Channels & Roles text
			REDESIGN_CHANNEL_NAME_TEXT: '#ecedef', // colours unread channel names in the server list
			REDESIGN_CHAT_INPUT_BACKGROUND: '#bcc1fa1a',
			REDESIGN_IMAGE_BUTTON_PRESSED_BACKGROUND: '#00000014',
			REDESIGN_INPUT_CONTROL_ACTIVE_BG: '#2c2d35',
			REDESIGN_INPUT_CONTROL_SELECTED: '#5865f2', // fills selected radio controls and the active portion of...
			SHARE_CHAT_INPUT_BACKGROUND: '#bcc1fa1a',
			SLIDER_TRACK_BACKGROUND: '#3f4048', // colours the unfilled portion of the slider track
			SPINE_DEFAULT: '#2c2d35', // colours channel-list thread connectors and the vertical...
			SPOILER_HIDDEN_BACKGROUND: '#41434d', // colours the cover over hidden spoiler text
			SPOILER_REVEALED_BACKGROUND: '#6c6f7c29',
			STAGE_CARD_PILL_BG: '#0c0c10',
			STANDALONE_CHANNEL_CONTENT_BACKGROUND: '#000000', // colours the channel header and status-bar backdrop
			STANDALONE_CHANNEL_HEADER_BORDER: '#6c6f7c3d', // colours the divider below the channel header
			STATUS_DANGER: '#f23f43',
			STATUS_ONLINE: '#23a55a',
			STATUS_POSITIVE: '#23a55a', // colours the positive activity icon in the profile bar
			STATUS_POSITIVE_BACKGROUND: '#248045',
			STATUS_POSITIVE_TEXT: '#ffffff',
			STATUS_SPEAKING: '#23a55a',
			STATUS_WARNING: '#f0b232',
			STATUS_WARNING_BACKGROUND: '#f0b232',
			STATUS_WARNING_TEXT: '#000000',
			STEAM_REVIEW_TEXT_MIXED: '#e09000',
			STEAM_REVIEW_TEXT_NEGATIVE: '#e55455',
			STEAM_REVIEW_TEXT_POSITIVE: '#3286e9',
			SWITCH_BACKGROUND_DEFAULT: '#6c6f7c33', // colours the track fill of switches that are off
			SWITCH_BACKGROUND_SELECTED_DEFAULT: '#5865f2', // colours the track fill of switches that are on
			SWITCH_BORDER_DEFAULT: '#6c6f7c33', // colours the track outline of switches that are off
			SWITCH_BORDER_SELECTED_DEFAULT: '#6c6f7c33', // colours the track outline of switches that are on
			SWITCH_THUMB_BACKGROUND_DEFAULT: '#ffffff', // colours the thumb of switches that are off
			SWITCH_THUMB_BACKGROUND_SELECTED_DEFAULT: '#ffffff', // colours the thumb of switches that are on
			SWITCH_THUMB_ICON_ACTIVE: '#5865f2',
			SWITCH_THUMB_ICON_DEFAULT: '#000000',
			TAB_BAR_BACKGROUND: '#131318',
			TAB_LABEL_TEXT_DEFAULT: '#c7c8ce',
			TAB_LABEL_TEXT_FOCUSED: '#e4e5e8',
			TABLEROW_BACKGROUND_DEFAULT: '#131318', // colours the default plugin-card background and member...
			TABLEROW_BACKGROUND_PRESSED: '#0c0c10',
			TABLEROW_ICON_COLOR_DEFAULT: '#c7c8ce', // colours the leading icons in Settings rows
			TEXT_BRAND: '#7984f5', // colours the improved update heading and divider
			TEXT_CODE: '#d4d5d8',
			TEXT_DEFAULT: '#dddee1', // colours the Boost Goal text, count and chevron
			TEXT_FEEDBACK_CRITICAL: '#fa777b', // colours error messages, their icon and required-field...
			TEXT_FEEDBACK_INFO: '#2eb6ff',
			TEXT_FEEDBACK_POSITIVE: '#2dc771', // colours the added update heading and divider
			TEXT_FEEDBACK_WARNING: '#f0b232', // colours the in progress update heading and divider
			TEXT_LINK: '#3c8ceb', // colours the Learn more link in the Family Centre...
			TEXT_MUTED: '#818491', // colours trailing Settings details, the chat composer...
			TEXT_OVERLAY_DARK: '#000000',
			TEXT_OVERLAY_LIGHT: '#ffffff', // colours the Join Voice button label
			TEXT_STATUS_DND: '#f23f43',
			TEXT_STATUS_IDLE: '#f0b232',
			TEXT_STATUS_OFFLINE: '#9597a3',
			TEXT_STATUS_ONLINE: '#23a55a', // colours the online-status dot beside the member count
			TEXT_STRONG: '#dddee1', // colours primary Settings row labels
			TEXT_SUBTLE: '#a8aab4', // colours Settings section headings, the chat online...
			TEXT_VOICE_CONNECTED: '#26b968',
			TEXT_VOICE_DISCONNECTED: '#f85b5f',
			TEXT_VOICE_SPEAKING: '#26b968',
			THEME_LOCKED_BLUR_FALLBACK: '#1e1f22f5',
			THREAD_CHANNEL_SPINE: '#4d505b',
			USER_PROFILE_ABOUT_ME_HEADING_TEXT: '#dddee1', // section headings on profiles, like "Bio"
			USER_PROFILE_CONTAINER_BACKGROUND: '#131318',
			USER_PROFILE_GRADIENT_BACKGROUND: '#000000', // your profile (the You page) background when you have no...
			VOICE_CHANNEL_USER_LIMIT_ACCENT_BACKGROUND: '#000000',
			VOICE_CHANNEL_USER_LIMIT_BACKGROUND: '#000000',
			VOICE_CHANNEL_USER_LIMIT_ICON: '#9597a3',
			VOICE_CHANNEL_USER_LIMIT_TEXT: '#9597a3',
			VOICE_VIDEO_VIDEO_TILE_BACKGROUND: '#2c2d3566',
			VOICE_VIDEO_VIDEO_TILE_BLUR_FALLBACK: '#1e1f227a',
			WHITE: '#ffffff', // colours selected server initials and the digits on...
		},
	},
}

export default plugin({
	// Registering in preInit means a picked theme is ready before Discord draws anything
	preInit({ themes }) {
		themes.registerGroup('Valenced-Themes', {
			name: 'Old Onyx',
		})

		themes.registerTheme('Valenced-Themes', 'old-onyx', {
			name: 'Old Onyx',
			description: 'Brings back the old Onyx theme before Discord refreshed.',
			getColors: () => colors,
		})
	},
})
