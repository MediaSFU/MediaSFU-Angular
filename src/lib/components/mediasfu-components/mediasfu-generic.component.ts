import {
  Component,
  EventEmitter,
  Output,
  HostListener,
  Injector,
  ChangeDetectorRef,
  Input,
  OnDestroy,
  OnInit,
  Optional,
  TemplateRef,
  ViewChild,
  inject,
} from '@angular/core';
import type { ScreenAudioChoice, ScreenAudioMode } from 'mediasfu-shared';
import { sessionReplaced, type SessionReplacedData } from 'mediasfu-shared';
import { ScreenAudioPromptService } from '../misc-components/screen-audio-prompt/screen-audio-prompt.service';
import { CommonModule } from '@angular/common';
import { CookieService } from 'ngx-cookie-service';
import { BehaviorSubject, Subscription, combineLatest } from 'rxjs';
import { Socket } from 'socket.io-client';
import {
  faPlayCircle,
  faPauseCircle,
  faStopCircle,
  faDotCircle,
  faRecordVinyl,
  faCog,
  faUsers,
  faClock,
  faUserPlus,
  faTools,
  faDesktop,
  faPoll,
  faUserFriends,
  faChalkboardTeacher,
  faMicrophone,
  faMicrophoneSlash,
  faVideo,
  faVideoSlash,
  faShareAlt,
  faSync,
  faPhone,
  faBars,
  faComments,
  faChartBar,
  faLanguage,
  faSun,
  faMoon,
} from '@fortawesome/free-solid-svg-icons';

import { initialValuesState } from '../../methods/utils/initial-values.util';
import { resolveEmbeddedControlFractions } from './embedded-container-sizing';

import { MainAspectComponent } from '../display-components/main-aspect-component/main-aspect-component.component';
import { ControlButtonsComponent } from '../display-components/control-buttons-component/control-buttons-component.component';
import { ControlButtonsAltComponent } from '../display-components/control-buttons-alt-component/control-buttons-alt-component.component';
import { ControlButtonsComponentTouch } from '../display-components/control-buttons-component-touch/control-buttons-component-touch.component';
import { OtherGridComponent } from '../display-components/other-grid-component/other-grid-component.component';
import { MainScreenComponent } from '../display-components/main-screen-component/main-screen-component.component';
import { MainGridComponent } from '../display-components/main-grid-component/main-grid-component.component';
import { SubAspectComponent } from '../display-components/sub-aspect-component/sub-aspect-component.component';
import { MainContainerComponent } from '../display-components/main-container-component/main-container-component.component';
import {
  TranslationSettingsModal,
  type TranslationChannelAvailability,
} from '../translation-components/translation-settings-modal/translation-settings-modal.component';
import {
  WelcomePage,
  WelcomePageOptions,
} from '../misc-components/welcome-page/welcome-page.component';

import { BackgroundModal } from '../background-components/background-modal/background-modal.component';
import { BreakoutRoomsModal } from '../breakout-components/breakout-rooms-modal.component';
import { ConfigureWhiteboardModal } from '../whiteboard-components/configure-whiteboard-modal/configure-whiteboard-modal.component';
import { Whiteboard } from '../whiteboard-components/whiteboard/whiteboard.component';
import { Screenboard } from '../screenboard-components/screenboard/screenboard.component';
import { ModernCoHostModalComponent } from '../../modern/modal-components/modern-co-host-modal.component';
import { ModernConfirmExitModalComponent } from '../../modern/modal-components/modern-confirm-exit-modal.component';
import { ModernConfirmHereModalComponent } from '../../modern/modal-components/modern-confirm-here-modal.component';
import { ModernDisplaySettingsModalComponent } from '../../modern/modal-components/modern-display-settings-modal.component';
import { ModernEventSettingsModalComponent } from '../../modern/modal-components/modern-event-settings-modal.component';
import { ModernMediaSettingsModalComponent } from '../../modern/modal-components/modern-media-settings-modal.component';
import { ModernMenuModalComponent } from '../../modern/modal-components/modern-menu-modal.component';
import { ModernMessagesModalComponent } from '../../modern/modal-components/modern-messages-modal.component';
import { ModernPollModalComponent } from '../../modern/modal-components/modern-poll-modal.component';
import { ModernParticipantsModalComponent } from '../../modern/modal-components/modern-participants-modal.component';
import { ModernRecordingModalComponent } from '../../modern/modal-components/modern-recording-modal.component';
import { ModernRequestsModalComponent } from '../../modern/modal-components/modern-requests-modal.component';
import { ModernShareEventModalComponent } from '../../modern/modal-components/modern-share-event-modal.component';
import { ModernWaitingRoomModalComponent } from '../../modern/modal-components/modern-waiting-room-modal.component';
import { ModernAlertComponent } from '../../modern/display-components/modern-alert.component';
import { ModernLoadingModalComponent } from '../../modern/display-components/modern-loading-modal.component';
import { ModernSidebarPanelComponent } from '../../modern/primitives/modern-sidebar-panel.component';
import { ScreenboardModal } from '../screenboard-components/screenboard-modal/screenboard-modal.component';
// pagination and display of media (samples)
import { FlexibleGrid } from '../display-components/flexible-grid/flexible-grid.component';
import { FlexibleVideo } from '../display-components/flexible-video/flexible-video.component';
import { AudioGrid } from '../display-components/audio-grid/audio-grid.component';
import { ModernParticipantsCounterBadgeComponent } from '../../modern/display-components/modern-participants-counter-badge.component';
import { ModernPaginationComponent } from '../../modern/display-components/modern-pagination.component';

import { MenuWidget } from '../display-components/control-widgets/menu-widget.component';
import { MessageWidget } from '../display-components/control-widgets/message-widget.component';
import { MenuRecordWidget } from '../display-components/control-widgets/menu-record-widget.component';
import { RecordTimerWidget } from '../display-components/control-widgets/record-timer-widget.component';
import { MenuParticipantsWidget } from '../display-components/control-widgets/menu-participants-widget.component';
import { ScreenShareWidget } from '../display-components/control-widgets/screenshare-widget.component';

import {
  ButtonTouch,
  ResponseJoinRoom,
  ResponseJoinLocalRoom,
  CoHostResponsibility,
  EventType,
  Participant,
  ConsumeSocket,
  MeetingRoomParams,
  VidCons,
  HParamsType,
  VParamsType,
  ScreenParamsType,
  AParamsType,
  UserRecordingParams,
  Stream,
  AudioDecibels,
  ScreenState,
  GridSizes,
  CustomMediaComponent,
  Message,
  WaitingRoomParticipant,
  ComponentSizes,
  Transport as TransportType,
  Shape,
  Poll,
  BreakoutParticipant,
  WhiteboardUser,
  Request,
  AllMembersData,
  AllMembersRestData,
  BreakoutRoomUpdatedData,
  AllWaitingRoomMembersData,
  MainButtonAlt,
  MainCustomButton,
  RecordParams,
  SeedData,
  UpdatedCoHostData,
  Settings,
  UpdateConsumingDomainsData,
  RecordingNoticeData,
  HostRequestResponseData,
  PollUpdatedData,
  PreJoinPageOptions,
  CreateMediaSFURoomOptions,
  JoinMediaSFURoomOptions,
  JoinRoomOnMediaSFUType,
  CreateRoomOnMediaSFUType,
} from '../../@types/types';
import { createResponseJoinRoom } from '../../methods/utils/create-response-join-room.util';

//import methods for control (samples)
// Import methods for control (samples)
import { LaunchMenuModal } from '../../methods/menu-methods/launch-menu-modal.service';
import { LaunchRecording } from '../../methods/recording-methods/launch-recording.service';
import { StartRecording } from '../../methods/recording-methods/start-recording.service';
import { ConfirmRecording } from '../../methods/recording-methods/confirm-recording.service';
import { LaunchWaiting } from '../../methods/waiting-methods/launch-waiting.service';
import { launchCoHost } from '../../methods/co-host-methods/launch-co-host.service';
import { LaunchMediaSettings } from '../../methods/media-settings-methods/launch-media-settings.service';
import { LaunchDisplaySettings } from '../../methods/display-settings-methods/launch-display-settings.service';
import { LaunchSettings } from '../../methods/settings-methods/launch-settings.service';
import { LaunchRequests } from '../../methods/requests-methods/launch-requests.service';
import { LaunchParticipants } from '../../methods/participants-methods/launch-participants.service';
import { LaunchMessages } from '../../methods/message-methods/launch-messages.service';
import { LaunchConfirmExit } from '../../methods/exit-methods/launch-confirm-exit.service';
import { SendMessage } from '../../methods/message-methods/send-message.service';
import { MuteParticipants } from '../../methods/participants-methods/mute-participants.service';
import { MessageParticipants } from '../../methods/participants-methods/message-participants.service';
import { RemoveParticipants } from '../../methods/participants-methods/remove-participants.service';

import { LaunchPoll } from '../../methods/polls-methods/launch-poll.service';
import { LaunchBreakoutRooms } from '../../methods/breakout-room-methods/launch-breakout-rooms.service';
import { LaunchConfigureWhiteboard } from '../../methods/whiteboard-methods/launch-configure-whiteboard.service';

// mediasfu functions -- examples
import { SocketManager } from '../../sockets/socket-manager.service';
import { JoinRoomClient } from '../../producer-client/producer-client-emits/join-room-client.service';
import { JoinLocalRoom } from '../../producers/producer-emits/join-local-room.service';
import { UpdateRoomParametersClient } from '../../producer-client/producer-client-emits/update-room-parameters-client.service';
import { CreateDeviceClient } from '../../producer-client/producer-client-emits/create-device-client.service';

import { SwitchVideoAlt } from '../../methods/stream-methods/switch-video-alt.service';
import { ClickVideo } from '../../methods/stream-methods/click-video.service';
import { ClickAudio } from '../../methods/stream-methods/click-audio.service';
import { ClickScreenShare } from '../../methods/stream-methods/click-screen-share.service';
import { StreamSuccessVideo } from '../../consumers/stream-success-video.service';
import { StreamSuccessAudio } from '../../consumers/stream-success-audio.service';
import { StreamSuccessScreen } from '../../consumers/stream-success-screen.service';
import { StreamSuccessAudioSwitch } from '../../consumers/stream-success-audio-switch.service';
import { CheckPermission } from '../../consumers/check-permission.service';

// mediasfu functions
import { UpdateMiniCardsGrid } from '../../consumers/update-mini-cards-grid.service';
import { MixStreams } from '../../consumers/mix-streams.service';
import { DispStreams } from '../../consumers/disp-streams.service';
import { StopShareScreen } from '../../consumers/stop-share-screen.service';
import { CheckScreenShare } from '../../consumers/check-screen-share.service';
import { StartShareScreen } from '../../consumers/start-share-screen.service';
import { RequestScreenShare } from '../../consumers/request-screen-share.service';
import { ReorderStreams } from '../../consumers/reorder-streams.service';
import { PrepopulateUserMedia } from '../../consumers/prepopulate-user-media.service';
import { GetVideos } from '../../consumers/get-videos.service';
import { RePort } from '../../consumers/re-port.service';
import { Trigger } from '../../consumers/trigger.service';
import { ConsumerResume } from '../../consumers/consumer-resume.service';
import { ConnectSendTransportAudio } from '../../consumers/connect-send-transport-audio.service';
import { ConnectSendTransportVideo } from '../../consumers/connect-send-transport-video.service';
import { ConnectSendTransportScreen } from '../../consumers/connect-send-transport-screen.service';
import { ProcessConsumerTransports } from '../../consumers/process-consumer-transports.service';
import { ResumePauseStreams } from '../../consumers/resume-pause-streams.service';
import { Readjust } from '../../consumers/readjust.service';
import { CheckGrid } from '../../consumers/check-grid.service';
import { GetEstimate } from '../../consumers/get-estimate.service';
import { CalculateRowsAndColumns } from '../../consumers/calculate-rows-and-columns.service';
import { AddVideosGrid } from '../../consumers/add-videos-grid.service';
import { OnScreenChanges } from '../../consumers/on-screen-changes.service';
import { sleep } from '../../methods/utils/sleep.util';
import { ChangeVids } from '../../consumers/change-vids.service';
import { CompareActiveNames } from '../../consumers/compare-active-names.service';
import { CompareScreenStates } from '../../consumers/compare-screen-states.service';
import { CreateSendTransport } from '../../consumers/create-send-transport.service';
import { ResumeSendTransportAudio } from '../../consumers/resume-send-transport-audio.service';
import { ReceiveAllPipedTransports } from '../../consumers/receive-all-piped-transports.service';
import { DisconnectSendTransportVideo } from '../../consumers/disconnect-send-transport-video.service';
import { DisconnectSendTransportAudio } from '../../consumers/disconnect-send-transport-audio.service';
import { DisconnectSendTransportScreen } from '../../consumers/disconnect-send-transport-screen.service';
import { ConnectSendTransport } from '../../consumers/connect-send-transport.service';
import { GetPipedProducersAlt } from '../../consumers/get-piped-producers-alt.service';
import { SignalNewConsumerTransport } from '../../consumers/signal-new-consumer-transport.service';
import { ConnectRecvTransport } from '../../consumers/connect-recv-transport.service';
import { ReUpdateInter } from '../../consumers/re-update-inter.service';
import { UpdateParticipantAudioDecibels } from '../../consumers/update-participant-audio-decibels.service';
import { CloseAndResize } from '../../consumers/close-and-resize.service';
import { AutoAdjust } from '../../consumers/auto-adjust.service';
import { SwitchUserVideoAlt } from '../../consumers/switch-user-video-alt.service';
import { SwitchUserVideo } from '../../consumers/switch-user-video.service';
import { SwitchUserAudio } from '../../consumers/switch-user-audio.service';
import { ReceiveRoomMessages } from '../../consumers/receive-room-messages.service';
import { FormatNumber } from '../../methods/utils/format-number.service';
import { ConnectIps } from '../../consumers/connect-ips.service';
import { ConnectLocalIps } from '../../consumers/connect-local-ips.service';

import { PollUpdated } from '../../methods/polls-methods/poll-updated.service';
import { HandleCreatePoll } from '../../methods/polls-methods/handle-create-poll.service';
import { HandleVotePoll } from '../../methods/polls-methods/handle-vote-poll.service';
import { HandleEndPoll } from '../../methods/polls-methods/handle-end-poll.service';

import { BreakoutRoomUpdated } from '../../methods/breakout-room-methods/breakout-room-updated.service';

import { StartMeetingProgressTimer } from '../../methods/utils/meeting-timer/start-meeting-progress-timer.service';
import { UpdateRecording } from '../../methods/recording-methods/update-recording.service';
import { StopRecording } from '../../methods/recording-methods/stop-recording.service';

import { UserWaiting } from '../../producers/socket-receive-methods/user-waiting.service';
import { PersonJoined } from '../../producers/socket-receive-methods/person-joined.service';
import { AllWaitingRoomMembers } from '../../producers/socket-receive-methods/all-waiting-room-members.service';
import { RoomRecordParams } from '../../producers/socket-receive-methods/room-record-params.service';
import { BanParticipant } from '../../producers/socket-receive-methods/ban-participant.service';
import { UpdatedCoHost } from '../../producers/socket-receive-methods/updated-co-host.service';
import { ParticipantRequested } from '../../producers/socket-receive-methods/participant-requested.service';
import { ScreenProducerId } from '../../producers/socket-receive-methods/screen-producer-id.service';
import { UpdateMediaSettings } from '../../producers/socket-receive-methods/update-media-settings.service';
import { ProducerMediaPaused } from '../../producers/socket-receive-methods/producer-media-paused.service';
import { ProducerMediaResumed } from '../../producers/socket-receive-methods/producer-media-resumed.service';
import { ProducerMediaClosed } from '../../producers/socket-receive-methods/producer-media-closed.service';
import { ControlMediaHost } from '../../producers/socket-receive-methods/control-media-host.service';
import { MeetingEnded } from '../../producers/socket-receive-methods/meeting-ended.service';
import { DisconnectUserSelf } from '../../producers/socket-receive-methods/disconnect-user-self.service';
import { ReceiveMessage } from '../../producers/socket-receive-methods/receive-message.service';
import { MeetingTimeRemaining } from '../../producers/socket-receive-methods/meeting-time-remaining.service';
import { MeetingStillThere } from '../../producers/socket-receive-methods/meeting-still-there.service';
import { StartRecords } from '../../producers/socket-receive-methods/start-records.service';
import { ReInitiateRecording } from '../../producers/socket-receive-methods/re-initiate-recording.service';
import { GetDomains } from '../../producers/socket-receive-methods/get-domains.service';
import { UpdateConsumingDomains } from '../../producers/socket-receive-methods/update-consuming-domains.service';
import { RecordingNotice } from '../../producers/socket-receive-methods/recording-notice.service';
import { TimeLeftRecording } from '../../producers/socket-receive-methods/time-left-recording.service';
import { StoppedRecording } from '../../producers/socket-receive-methods/stopped-recording.service';
import { HostRequestResponse } from '../../producers/socket-receive-methods/host-request-response.service';
import { AllMembers } from '../../producers/socket-receive-methods/all-members.service';
import { AllMembersRest } from '../../producers/socket-receive-methods/all-members-rest.service';
import { Disconnect } from '../../producers/socket-receive-methods/disconnect.service';
import { PanelistsUpdated } from '../../producers/socket-receive-methods/panelists-updated.service';
import { PanelistFocusChanged } from '../../producers/socket-receive-methods/panelist-focus-changed.service';
import { ReceiveControlMedia } from '../../producers/socket-receive-methods/receive-control-media.service';
import { AddedAsPanelist } from '../../producers/socket-receive-methods/added-as-panelist.service';
import { RemovedFromPanelists } from '../../producers/socket-receive-methods/removed-from-panelists.service';
import { PermissionUpdated } from '../../producers/socket-receive-methods/permission-updated.service';
import { PermissionConfigUpdated } from '../../producers/socket-receive-methods/permission-config-updated.service';
import {
  createLiveSubtitle,
  isSubtitleExpired,
  TranslationReceiveMethods,
  type TranslationProducerMap,
  type TranslationRoomConfig,
  type TranslationTranscriptData,
} from '../../producers/socket-receive-methods/translation-receive-methods.service';
import { TranslationConsumerSwitch } from '../../consumers/translation-consumer-switch.service';
import { PermissionConfig } from '../../methods/permissions-methods/update-permission-config.service';
import { LiveSubtitleService } from '../../services/live-subtitle.service';

import { CaptureCanvasStream } from '../../methods/whiteboard-methods/capture-canvas-stream.service';
import { ResumePauseAudioStreams } from '../../consumers/resume-pause-audio-streams.service';
import { ProcessConsumerTransportsAudio } from '../../consumers/process-consumer-transports-audio.service';

import { types } from 'mediasoup-client';
type Device = types.Device;
type Producer = types.Producer;
type ProducerOptions = types.ProducerOptions;
type RtpCapabilities = types.RtpCapabilities;
type Transport = types.Transport;;
import type { SelfieSegmentation } from '@mediapipe/selfie_segmentation';
import { MediasfuUICustomOverrides } from '../../@types/ui-overrides.types';
import { UIOverrideResolverService } from '../../services/ui-override-resolver.service';
import { WithOverrideDirective } from '../../directives/with-override.directive';

interface TranslationAwareParticipant extends Participant {
  translationEnabled?: boolean;
  translationDefaultOutputLanguage?: string | null;
  translationOriginalProducerId?: string | null;
  translationInputLanguage?: string | null;
}

interface SpeakerTranslationState {
  speakerId: string;
  speakerName: string;
  inputLanguage: string;
  outputLanguage: string;
  originalProducerId: string;
  enabled: boolean;
}

interface SpeakerTranslationStateUpdateOptions {
  speakerName?: string;
  inputLanguage?: string;
  enabled?: boolean;
}

export type MediasfuGenericOptions = {
  PrejoinPage?: (options: PreJoinPageOptions | WelcomePageOptions) => HTMLElement;
  localLink?: string;
  connectMediaSFU?: boolean;
  credentials?: { apiUserName: string; apiKey: string };
  useLocalUIMode?: boolean;
  seedData?: SeedData;
  useSeed?: boolean;
  imgSrc?: string;
  sourceParameters?: { [key: string]: any };
  updateSourceParameters?: (data: { [key: string]: any }) => void;
  returnUI?: boolean;
  /** Disable camera simulcast even in larger rooms. */
  simulcastOff?: boolean;
  /** Capacity hint for servers that omit capacity in their join response. */
  roomCapacity?: number;
  noUIPreJoinOptions?: CreateMediaSFURoomOptions | JoinMediaSFURoomOptions;
  joinMediaSFURoom?: JoinRoomOnMediaSFUType;
  createMediaSFURoom?: CreateRoomOnMediaSFUType;
  containerWidthFraction?: number;
  containerHeightFraction?: number;
  canUsePersonalTranslation?: boolean;
  personalTranslationUsername?: string;
};

type SidebarPanelContent =
  | 'menu'
  | 'messages'
  | 'participants'
  | 'shareEvent'
  | 'recording'
  | 'eventSettings'
  | 'translation'
  | 'requests'
  | 'waiting'
  | 'coHost'
  | 'mediaSettings'
  | 'background'
  | 'displaySettings'
  | 'poll'
  | 'breakoutRooms'
  | 'configureWhiteboard';

type SidebarContent = 'none' | SidebarPanelContent;

/**
 * MediasfuGeneric component provides a customizable interface with a full suite of modal windows and flexible layout options for interactive media applications.
 *
 * @component
 * @selector app-mediasfu-generic
 * @standalone true
 * @imports [RouterOutlet, CommonModule, BreakoutRoomsModal, BackgroundModal, CoHostModal, AlertComponent, AudioGrid, ControlButtonsAltComponent, ControlButtonsComponentTouch, ControlButtonsComponent, FlexibleGrid, FlexibleVideo, LoadingModal, Pagination, SubAspectComponent, DisplaySettingsModal, EventSettingsModal, ConfirmExitModal, MediaSettingsModal, MenuModal, MessagesModal, ConfirmHereModal, ShareEventModal, WelcomePage, ParticipantsModal, PollModal, RecordingModal, RequestsModal, MainAspectComponent, MainContainerComponent, MainGridComponent, MainScreenComponent, OtherGridComponent, Screenboard, ScreenboardModal, Whiteboard, ConfigureWhiteboardModal, WaitingRoomModal, MenuWidget, MessageWidget, MenuRecordWidget, RecordTimerWidget, MenuParticipantsWidget, ScreenShareWidget]
 *
 * @template
 * The template structure:
 * - Conditional rendering of a PrejoinPage or WelcomePage for introductory or pre-session screens.
 * - Main content area with nested components for grid layouts, flexible video, and audio grids.
 * - Modals for user interactions, including participant management, event settings, breakout rooms, whiteboarding, and media settings.
 *
 * @input {any} PrejoinPage - Component for the prejoin page, defaults to `WelcomePage`.
 * @input {MediasfuGenericOptions} options - Configuration options for the component.
 * @input {boolean} connectMediaSFU - Flag to enable/disable connection to the MediaSFU server.
 * @input {string} localLink - Local link for the Community Edition server.
 * @input {{ apiUserName: string; apiKey: string }} credentials - API credentials for secure access.
 * @input {boolean} useLocalUIMode - Flag to toggle local UI settings.
 * @input {SeedData} seedData - Seed data for initializing the component with specific configurations.
 * @input {boolean} useSeed - Enable/disable use of seed data.
 * @input {string} imgSrc - URL for branding images or logos.
 * @input {object} sourceParameters - Additional parameters for the source.
 * @input {Function} updateSourceParameters - Function to update the source parameters.
 * @input {boolean} returnUI - Flag to return the UI elements.
 * @input {CreateMediaSFURoomOptions | JoinMediaSFURoomOptions} noUIPreJoinOptions - Options for the prejoin page without UI.
 * @input {JoinRoomOnMediaSFUType} joinMediaSFURoom - Function to join a room on MediaSFU.
 * @input {CreateRoomOnMediaSFUType} createMediaSFURoom - Function to create a room on MediaSFU.
 * @input {any} customVideoCard - Custom component to replace the default VideoCard component.
 * @input {any} customAudioCard - Custom component to replace the default AudioCard component.
 * @input {any} customMiniCard - Custom component to replace the default MiniCard component.
 * @input {any} customMainComponent - Custom component that provides complete control over the main UI, bypassing default MediaSFU styling.
 *
 * @property {string} title - The title of the component, defaults to "MediaSFU-Generic".
 *
 * @styles
 * Component-specific styles, including full-screen settings and customizable colors for backgrounds.
 *
 * @providers [CookieService] - Provides cookies service for session handling.
 *
 * @constructor
 * @class MediasfuGeneric
 * @implements OnInit, OnDestroy
 *
 * @method ngOnInit - Initializes the component and its configurations.
 * @method ngOnDestroy - Performs cleanup, removing event listeners and intervals as needed.
 *
 * @example
 * ```html
 * <app-mediasfu-generic
 *   [PrejoinPage]="CustomPrejoinComponent"
 *   [localLink]="'https://localhost:3000'"
 *   [connectMediaSFU]="true"
 *   [credentials]="{ apiUserName: 'username', apiKey: 'apikey' }"
 *   [useLocalUIMode]="true"
 *   [seedData]="seedDataObject"
 *   [useSeed]="true"
 *   [imgSrc]="'https://example.com/logo.png'"
 *   [sourceParameters]="{ source: 'camera', width: 640, height: 480 }"
 *   [updateSourceParameters]="updateSourceParameters"
 *   [returnUI]="true"
 *   [noUIPreJoinOptions]="{ roomName: 'room1', userName: 'user1' }"
 *   [joinMediaSFURoom]="joinMediaSFURoom"
 *   [createMediaSFURoom]="createMediaSFURoom"
 *   [customVideoCard]="CustomVideoCardComponent"
 *   [customAudioCard]="CustomAudioCardComponent"
 *   [customMiniCard]="CustomMiniCardComponent"
 *   [customMainComponent]="CustomMainComponent">
 * </app-mediasfu-generic>
 * ```
 */


@Component({
  selector: 'app-mediasfu-generic',
  imports: [
    CommonModule,
    BreakoutRoomsModal,
    BackgroundModal,
    ModernCoHostModalComponent,
    ModernAlertComponent,
    AudioGrid,
    ControlButtonsComponentTouch,
    ControlButtonsComponent,
    FlexibleGrid,
    FlexibleVideo,
    ModernLoadingModalComponent,
    ModernPaginationComponent,
    ModernParticipantsCounterBadgeComponent,
    SubAspectComponent,
    ModernDisplaySettingsModalComponent,
    ModernEventSettingsModalComponent,
    ModernConfirmExitModalComponent,
    TranslationSettingsModal,
    ModernMenuModalComponent,
    ModernMessagesModalComponent,
    ModernConfirmHereModalComponent,
    ModernShareEventModalComponent,
    ModernParticipantsModalComponent,
    ModernPollModalComponent,
    ModernRecordingModalComponent,
    ModernRequestsModalComponent,
    ModernMediaSettingsModalComponent,
    MainAspectComponent,
    MainContainerComponent,
    MainGridComponent,
    MainScreenComponent,
    ModernSidebarPanelComponent,
    OtherGridComponent,
    ScreenboardModal,
    Whiteboard,
    ConfigureWhiteboardModal,
    ModernWaitingRoomModalComponent,
    WithOverrideDirective,
  ],
  template: `
    <ng-template #standardUiTemplate>
    <!-- Custom Main Component (if provided) - full control over styling -->
    <ng-container *ngIf="customMainComponent && validated.value">
      <ng-container
        *ngComponentOutlet="
          customMainComponent.component || customMainComponent;
          injector: customMainComponent.injector
        "
      >
      </ng-container>
    </ng-container>

    <!-- Default MediaSFU wrapper with standard styling -->
    <div
      *ngIf="!customMainComponent"
      class="MediaSFU"
      [ngStyle]="rootContainerStyle()"
    >
      <ng-container *ngIf="!validated.value; else mainContent">
        <ng-container
          *ngComponentOutlet="
            PrejoinPageComponent.component;
            injector: PrejoinPageComponent.injector
          "
        >
        </ng-container>
      </ng-container>

      <ng-template #mainContent>
        <!-- Custom Main Component (if provided) -->
        <ng-container *ngIf="customMainComponent">
          <ng-container
            *ngComponentOutlet="
              customMainComponent.component || customMainComponent;
              injector: customMainComponent.injector
            "
          >
          </ng-container>
        </ng-container>

        <!-- Default Main Component -->
        <ng-container *ngIf="hasStandardUI && !customMainComponent">
          <ng-container
            *appWithOverride="
              'mainContainer';
              default: MainContainerComponentRef;
              props: mainContainerOverrideProps
            "
          >
            <app-main-container-component
              [containerWidthFraction]="containerWidthFraction"
              [containerHeightFraction]="containerHeightFraction"
            >
              <ng-container
                *appWithOverride="
                  'mainAspect';
                  default: MainAspectComponentRef;
                  props: mainAspectOverrideProps
                "
              >
                <app-main-aspect-component
                  [containerWidthFraction]="containerWidthFraction"
                  [containerHeightFraction]="containerHeightFraction"
                  [backgroundColor]="roomSurfaceColor()"
                  [defaultFraction]="mainContentHeightFraction"
                  [showControls]="eventType.value === 'webinar' || eventType.value === 'conference'"
                  [updateIsWideScreen]="updateIsWideScreen"
                  [updateIsMediumScreen]="updateIsMediumScreen"
                  [updateIsSmallScreen]="updateIsSmallScreen"
                  [containerStyle]="mainAspectContainerStyle()"
                >
                  <ng-container
                    *appWithOverride="
                      'mainScreen';
                      default: MainScreenComponentRef;
                      props: mainScreenOverrideProps
                    "
                  >
                    <app-main-screen-component
                      [doStack]="true"
                      [mainSize]="mainHeightWidth.value"
                      [containerWidthFraction]="containerWidthFraction"
                      [containerHeightFraction]="containerHeightFraction"
                      [defaultFraction]="mainContentHeightFraction"
                      [showControls]="eventType.value === 'webinar' || eventType.value === 'conference'"
                      [containerStyle]="mainScreenContainerStyle()"
                      [updateComponentSizes]="updateComponentSizes"
                    >
                      <ng-container
                        *appWithOverride="
                          'mainGrid';
                          default: MainGridComponentRef;
                          props: mainGridOverrideProps
                        "
                      >
                        <app-main-grid-component
                          [height]="componentSizes.value.mainHeight"
                          [width]="componentSizes.value.mainWidth"
                          [backgroundColor]="roomSurfaceColor()"
                          [mainSize]="mainHeightWidth.value"
                          [showAspect]="mainHeightWidth.value > 0"
                          [timeBackgroundColor]="recordState.value"
                          [meetingProgressTime]="meetingProgressTime.value"
                        >
                          <ng-container
                            *appWithOverride="
                              'flexibleVideo';
                              default: FlexibleVideoComponentRef;
                              props: flexibleVideoOverrideProps
                            "
                          >
                            <app-flexible-video
                              [customWidth]="componentSizes.value.mainWidth"
                              [customHeight]="componentSizes.value.mainHeight"
                              [rows]="1"
                              [columns]="1"
                              [componentsToRender]="mainGridStream.value"
                              [showAspect]="
                                mainGridStream.value.length > 0 &&
                                !(whiteboardStarted.value && !whiteboardEnded.value)
                              "
                              [localStreamScreen]="localStreamScreen.value!"
                              [annotateScreenStream]="annotateScreenStream.value"
                              [Screenboard]="shared.value ? ScreenboardWidget : undefined"
                            >
                            </app-flexible-video>
                          </ng-container>
                          <ng-container
                            *appWithOverride="
                              'whiteboard';
                              default: WhiteboardComponentRef;
                              props: whiteboardOverrideProps
                            "
                          >
                            <app-whiteboard
                              [customWidth]="componentSizes.value.mainWidth"
                              [customHeight]="componentSizes.value.mainHeight"
                              [parameters]="mediaSFUParameters"
                              [showAspect]="whiteboardStarted.value && !whiteboardEnded.value"
                            ></app-whiteboard>
                          </ng-container>
                          <ng-container
                            *appWithOverride="
                              'controlButtonsTouch';
                              default: ControlButtonsTouchComponentRef;
                              props: controlButtonsTouchBroadcastOverrideProps
                            "
                          >
                            <app-control-buttons-component-touch
                              [buttons]="controlBroadcastButtons"
                              [position]="'right'"
                              [location]="'bottom'"
                              [direction]="'vertical'"
                              [showAspect]="eventType.value === 'broadcast'"
                            ></app-control-buttons-component-touch>
                          </ng-container>
                          <ng-container
                            *appWithOverride="
                              'controlButtonsTouch';
                              default: ControlButtonsTouchComponentRef;
                              props: controlButtonsTouchRecordOverrideProps
                            "
                          >
                            <app-control-buttons-component-touch
                              [buttons]="recordButton"
                              [direction]="'horizontal'"
                              [showAspect]="
                                eventType.value === 'broadcast' &&
                                !showRecordButtons.value &&
                                islevel.value === '2'
                              "
                              [location]="'bottom'"
                              [position]="'middle'"
                            ></app-control-buttons-component-touch>
                          </ng-container>
                          <ng-container
                            *appWithOverride="
                              'controlButtonsTouch';
                              default: ControlButtonsTouchComponentRef;
                              props: controlButtonsTouchRecordAltOverrideProps
                            "
                          >
                            <app-control-buttons-component-touch
                              [buttons]="recordButtons"
                              [direction]="'horizontal'"
                              [showAspect]="
                                eventType.value === 'broadcast' &&
                                showRecordButtons.value &&
                                islevel.value === '2'
                              "
                              [location]="'bottom'"
                              [position]="'middle'"
                            ></app-control-buttons-component-touch>
                          </ng-container>
                          <app-modern-participants-counter-badge
                            [participantsCount]="participantsCounter.value"
                            [position]="'bottomLeft'"
                            [showBadge]="mainHeightWidth.value > 0"
                            [isDarkMode]="modernMenuDarkMode.value"
                          ></app-modern-participants-counter-badge>
                        </app-main-grid-component>
                      </ng-container>

                      <ng-container
                        *appWithOverride="
                          'otherGrid';
                          default: OtherGridComponentRef;
                          props: otherGridOverrideProps
                        "
                      >
                        <app-other-grid-component
                          [height]="componentSizes.value.otherHeight"
                          [width]="componentSizes.value.otherWidth"
                          [backgroundColor]="roomSurfaceColor()"
                          [showAspect]="mainHeightWidth.value !== 100"
                          [timeBackgroundColor]="recordState.value"
                          [showTimer]="mainHeightWidth.value === 0"
                          [meetingProgressTime]="meetingProgressTime.value"
                        >
                          <div
                            *ngIf="doPaginate.value"
                            [style.width]="paginationDirection.value == 'horizontal' ? componentSizes.value.otherWidth + 'px' : paginationHeightWidth.value + 'px'"
                            [style.height]="paginationDirection.value == 'horizontal' ? paginationHeightWidth.value + 'px' : componentSizes.value.otherHeight + 'px'"
                            [style.display]="doPaginate.value ? 'flex' : 'none'"
                            [style.flex-direction]="paginationDirection.value == 'horizontal' ? 'row' : 'column'"
                            [style.justify-content]="'center'"
                            [style.align-items]="'center'"
                            [style.padding]="'0'"
                            [style.margin]="'0'"
                          >
                            <ng-container
                              *appWithOverride="
                                'pagination';
                                default: PaginationComponentRef;
                                props: paginationOverrideProps
                              "
                            >
                              <app-modern-pagination
                                [totalPages]="numberPages.value"
                                [currentUserPage]="currentUserPage.value"
                                [showAspect]="doPaginate.value"
                                [paginationHeight]="paginationHeightWidth.value"
                                [direction]="paginationDirection.value"
                                [parameters]="mediaSFUParameters"
                              ></app-modern-pagination>
                            </ng-container>
                          </div>

                          <ng-container
                            *appWithOverride="
                              'audioGrid';
                              default: AudioGridComponentRef;
                              props: audioGridOverrideProps
                            "
                          >
                            <app-audio-grid [componentsToRender]="audioOnlyStreams.value"></app-audio-grid>
                          </ng-container>

                          <ng-container
                            *appWithOverride="
                              'controlButtonsTouch';
                              default: ControlButtonsTouchComponentRef;
                              props: controlButtonsTouchChatOverrideProps
                            "
                          >
                            <app-control-buttons-component-touch
                              [buttons]="controlChatButtons"
                              [position]="'right'"
                              [location]="'bottom'"
                              [direction]="'vertical'"
                              [showAspect]="eventType.value === 'chat'"
                            ></app-control-buttons-component-touch>
                          </ng-container>

                          <ng-container
                            *appWithOverride="
                              'flexibleGrid';
                              default: FlexibleGridComponentRef;
                              props: flexibleGridOverrideProps
                            "
                          >
                            <app-flexible-grid
                              [customWidth]="gridSizes.value.gridWidth!"
                              [customHeight]="gridSizes.value.gridHeight!"
                              [rows]="gridRows.value"
                              [columns]="gridCols.value"
                              [componentsToRender]="otherGridStreams.value[0]"
                              [backgroundColor]="roomSurfaceColor()"
                            ></app-flexible-grid>
                          </ng-container>
                          <ng-container
                            *appWithOverride="
                              'flexibleGridAlt';
                              default: FlexibleGridComponentRef;
                              props: flexibleGridAltOverrideProps
                            "
                          >
                            <app-flexible-grid
                              [customWidth]="gridSizes.value.altGridWidth!"
                              [customHeight]="gridSizes.value.altGridHeight!"
                              [rows]="altGridRows.value"
                              [columns]="altGridCols.value"
                              [componentsToRender]="otherGridStreams.value[1]"
                              [backgroundColor]="roomSurfaceColor()"
                            ></app-flexible-grid>
                          </ng-container>
                          <app-modern-participants-counter-badge
                            [participantsCount]="participantsCounter.value"
                            [position]="'topRight'"
                            [showBadge]="mainHeightWidth.value === 0"
                            [isDarkMode]="modernMenuDarkMode.value"
                          ></app-modern-participants-counter-badge>
                        </app-other-grid-component>
                      </ng-container>
                    </app-main-screen-component>
                  </ng-container>

                  <app-modern-sidebar-panel
                    *ngIf="shouldUseSidebar()"
                    [ngStyle]="sidebarThemeVars()"
                    [style.position]="'absolute'"
                    [style.top.px]="0"
                    [style.right.px]="0"
                    [style.zIndex]="12"
                    [style.width.px]="isSidebarVisible() ? sidebarWidth() : 0"
                    [style.height.px]="componentSizes.value.mainHeight || 0"
                    [style.pointer-events]="isSidebarVisible() ? 'auto' : 'none'"
                    [visible]="isSidebarVisible()"
                    [width]="sidebarWidth()"
                    [height]="componentSizes.value.mainHeight || 0"
                    [title]="sidebarTitle()"
                    [badgeText]="sidebarBadgeText()"
                    [contentKey]="activeSidebarContent.value"
                    [backLabel]="sidebarBackLabel()"
                    [canNavigateBack]="sidebarNavigationStack.value.length > 0"
                    (navigateBack)="sidebarNavigateBack()"
                    (close)="closeSidebar()"
                  >
                        <ng-container [ngSwitch]="activeSidebarContent.value">
                              <ng-container *ngSwitchCase="'menu'">
                                <ng-container
                                  *appWithOverride="
                                    'menuModal';
                                    default: SidebarMenuModalComponentRef;
                                    props: sidebarMenuModalOverrideProps
                                  "
                                >
                                  <app-modern-menu-modal
                                    [backgroundColor]="'transparent'"
                                    [contentStyle]="sidebarEmbeddedModalContentStyle"
                                    [isVisible]="true"
                                    [isDarkMode]="modernMenuDarkMode.value"
                                    [onToggleTheme]="updateModernThemeDarkMode"
                                    [onClose]="closeSidebar"
                                    [customButtons]="customMenuButtons"
                                    [roomName]="roomName.value"
                                    [adminPasscode]="adminPasscode.value"
                                    [islevel]="islevel.value"
                                    [eventType]="eventType.value"
                                    [localLink]="localLink"
                                    [renderMode]="'inline'"
                                    [showHeader]="false"
                                  ></app-modern-menu-modal>
                                </ng-container>
                              </ng-container>

                              <ng-container *ngSwitchCase="'messages'">
                                <ng-container
                                  *appWithOverride="
                                    'messagesModal';
                                    default: MessagesModalComponentRef;
                                    props: sidebarMessagesModalOverrideProps
                                  "
                                >
                                  <app-messages-modal
                                    [backgroundColor]="'transparent'"
                                    [contentStyle]="sidebarEmbeddedModalContentStyle"
                                    [isMessagesModalVisible]="true"
                                    [onMessagesClose]="closeSidebar"
                                    [messages]="messages.value"
                                    [eventType]="eventType.value"
                                    [member]="member.value"
                                    [islevel]="islevel.value"
                                    [coHostResponsibility]="coHostResponsibility.value"
                                    [coHost]="coHost.value"
                                    [startDirectMessage]="startDirectMessage.value"
                                    [directMessageDetails]="directMessageDetails.value"
                                    [updateStartDirectMessage]="updateStartDirectMessage"
                                    [updateDirectMessageDetails]="updateDirectMessageDetails"
                                    [showAlert]="showAlert"
                                    [roomName]="roomName.value"
                                    [socket]="socket.value"
                                    [chatSetting]="chatSetting.value"
                                    [renderMode]="'inline'"
                                    [showHeader]="false"
                                  ></app-messages-modal>
                                </ng-container>
                              </ng-container>

                              <ng-container *ngSwitchCase="'shareEvent'">
                                <app-share-event-modal
                                  [isShareEventModalVisible]="true"
                                  [isDarkMode]="modernMenuDarkMode.value"
                                  [onShareEventClose]="onShareEventClose"
                                  [roomName]="roomName.value"
                                  [islevel]="islevel.value"
                                  [adminPasscode]="adminPasscode.value"
                                  [eventType]="eventType.value"
                                  [localLink]="localLink"
                                  [contentStyle]="sidebarEmbeddedModalContentStyle"
                                  [renderMode]="'inline'"
                                  [showHeader]="false"
                                ></app-share-event-modal>
                              </ng-container>

                              <ng-container *ngSwitchCase="'participants'">
                                <ng-container
                                  *appWithOverride="
                                    'participantsModal';
                                    default: ParticipantsModalComponentRef;
                                    props: sidebarParticipantsModalOverrideProps
                                  "
                                >
                                  <app-participants-modal
                                    [backgroundColor]="'transparent'"
                                    [contentStyle]="sidebarEmbeddedModalContentStyle"
                                    [isParticipantsModalVisible]="true"
                                    [onParticipantsClose]="closeSidebar"
                                    [participantsCounter]="filteredParticipants.value.length"
                                    [onParticipantsFilterChange]="onParticipantsFilterChange"
                                    [parameters]="participantsModalOverrideProps().parameters"
                                    [renderMode]="'inline'"
                                    [showHeader]="false"
                                  ></app-participants-modal>
                                </ng-container>
                              </ng-container>

                              <ng-container *ngSwitchCase="'recording'">
                                <ng-container
                                  *appWithOverride="
                                    'recordingModal';
                                    default: RecordingModalComponentRef;
                                    props: sidebarRecordingModalOverrideProps
                                  "
                                >
                                  <app-recording-modal
                                    [backgroundColor]="'transparent'"
                                    [contentStyle]="sidebarEmbeddedModalContentStyle"
                                    [isRecordingModalVisible]="true"
                                    [onClose]="onRecordingClose"
                                    [startRecording]="startRecording.startRecording"
                                    [confirmRecording]="confirmRecording.confirmRecording"
                                    [parameters]="mediaSFUParameters"
                                    [renderMode]="'inline'"
                                    [showHeader]="false"
                                  ></app-recording-modal>
                                </ng-container>
                              </ng-container>

                              <ng-container *ngSwitchCase="'eventSettings'">
                                <ng-container
                                  *appWithOverride="
                                    'eventSettingsModal';
                                    default: EventSettingsModalComponentRef;
                                    props: sidebarEventSettingsModalOverrideProps
                                  "
                                >
                                  <app-event-settings-modal
                                    [isEventSettingsModalVisible]="true"
                                    [isDarkMode]="modernMenuDarkMode.value"
                                    [onEventSettingsClose]="onEventSettingsClose"
                                    [audioSetting]="audioSetting.value"
                                    [videoSetting]="videoSetting.value"
                                    [screenshareSetting]="screenshareSetting.value"
                                    [chatSetting]="chatSetting.value"
                                    [updateAudioSetting]="updateAudioSetting"
                                    [updateVideoSetting]="updateVideoSetting"
                                    [updateScreenshareSetting]="updateScreenshareSetting"
                                    [updateChatSetting]="updateChatSetting"
                                    [updateIsSettingsModalVisible]="updateIsSettingsModalVisible"
                                    [roomName]="roomName.value"
                                    [socket]="socket.value"
                                    [showAlert]="showAlert"
                                    [backgroundColor]="'transparent'"
                                    [contentStyle]="sidebarEmbeddedModalContentStyle"
                                    [renderMode]="'inline'"
                                    [showHeader]="false"
                                  ></app-event-settings-modal>
                                </ng-container>
                              </ng-container>

                              <ng-container *ngSwitchCase="'translation'">
                                <ng-container
                                  *appWithOverride="
                                    'translationSettingsModal';
                                    default: TranslationSettingsModalComponentRef;
                                    props: sidebarTranslationSettingsModalOverrideProps
                                  "
                                >
                                  <app-translation-settings-modal
                                    [isVisible]="true"
                                    [onClose]="onTranslationSettingsClose"
                                    [isDarkMode]="modernMenuDarkMode.value"
                                    [translationSupported]="translationSupported.value"
                                    [translationConfig]="translationConfig.value"
                                    [member]="member.value"
                                    [islevel]="islevel.value"
                                    [audioProducerId]="audioProducer.value?.id ?? null"
                                    [participants]="participants.value"
                                    [mySpokenLanguage]="mySpokenLanguage.value"
                                    [mySpokenLanguageEnabled]="mySpokenLanguageEnabled.value"
                                    [myDefaultOutputLanguage]="myDefaultOutputLanguage.value"
                                    [myDefaultListenLanguage]="myDefaultListenLanguage.value"
                                    [listenPreferences]="listenPreferences.value"
                                    [availableTranslationChannels]="availableTranslationChannels.value"
                                    [updateMySpokenLanguage]="updateMySpokenLanguage"
                                    [updateMySpokenLanguageEnabled]="updateMySpokenLanguageEnabled"
                                    [updateMyDefaultOutputLanguage]="updateMyDefaultOutputLanguage"
                                    [updateMyDefaultListenLanguage]="updateMyDefaultListenLanguage"
                                    [updateListenPreferences]="updateListenPreferences"
                                    [socket]="socket.value"
                                    [roomName]="roomName.value"
                                    [showAlert]="showAlert"
                                    [showSubtitlesOnCards]="liveSubtitleService.getShowSubtitlesOnCards()"
                                    [updateShowSubtitlesOnCards]="updateShowSubtitlesOnCards"
                                    [canUsePersonalTranslation]="canUsePersonalTranslation"
                                    [personalTranslationUsername]="personalTranslationUsername"
                                    [contentStyle]="sidebarEmbeddedModalContentStyle"
                                    [renderMode]="'inline'"
                                    [showHeader]="false"
                                  ></app-translation-settings-modal>
                                </ng-container>
                              </ng-container>

                              <ng-container *ngSwitchCase="'requests'">
                                <ng-container
                                  *appWithOverride="
                                    'requestsModal';
                                    default: RequestsModalComponentRef;
                                    props: sidebarRequestsModalOverrideProps
                                  "
                                >
                                  <app-requests-modal
                                    [backgroundColor]="'transparent'"
                                    [contentStyle]="sidebarEmbeddedModalContentStyle"
                                    [isRequestsModalVisible]="true"
                                    [onRequestClose]="onRequestClose"
                                    [requestCounter]="requestCounter.value"
                                    [onRequestFilterChange]="onRequestFilterChange"
                                    [updateRequestList]="updateRequestList"
                                    [requestList]="filteredRequestList.value"
                                    [roomName]="roomName.value"
                                    [socket]="socket.value"
                                    [parameters]="mediaSFUParameters"
                                    [renderMode]="'inline'"
                                    [showHeader]="false"
                                  ></app-requests-modal>
                                </ng-container>
                              </ng-container>

                              <ng-container *ngSwitchCase="'waiting'">
                                <ng-container
                                  *appWithOverride="
                                    'waitingRoomModal';
                                    default: WaitingRoomModalComponentRef;
                                    props: sidebarWaitingRoomModalOverrideProps
                                  "
                                >
                                  <app-waiting-room-modal
                                    [backgroundColor]="'transparent'"
                                    [contentStyle]="sidebarEmbeddedModalContentStyle"
                                    [isWaitingModalVisible]="true"
                                    [onWaitingRoomClose]="onWaitingRoomClose"
                                    [waitingRoomCounter]="waitingRoomCounter.value"
                                    [onWaitingRoomFilterChange]="onWaitingRoomFilterChange"
                                    [waitingRoomList]="filteredWaitingRoomList.value"
                                    [updateWaitingList]="updateWaitingRoomList"
                                    [roomName]="roomName.value"
                                    [socket]="socket.value"
                                    [parameters]="waitingRoomModalOverrideProps().parameters"
                                    [renderMode]="'inline'"
                                    [showHeader]="false"
                                  ></app-waiting-room-modal>
                                </ng-container>
                              </ng-container>

                              <ng-container *ngSwitchCase="'coHost'">
                                <ng-container
                                  *appWithOverride="
                                    'coHostModal';
                                    default: CoHostModalComponentRef;
                                    props: sidebarCoHostModalOverrideProps
                                  "
                                >
                                  <app-co-host-modal
                                    [backgroundColor]="'transparent'"
                                    [contentStyle]="sidebarEmbeddedModalContentStyle"
                                    [isCoHostModalVisible]="true"
                                    [onCoHostClose]="onCoHostClose"
                                    [coHostResponsibility]="coHostResponsibility.value"
                                    [participants]="participants.value"
                                    [currentCohost]="coHost.value"
                                    [roomName]="roomName.value"
                                    [showAlert]="showAlert"
                                    [updateCoHostResponsibility]="updateCoHostResponsibility"
                                    [updateCoHost]="updateCoHost"
                                    [updateIsCoHostModalVisible]="updateIsCoHostModalVisible"
                                    [socket]="socket.value"
                                    [renderMode]="'inline'"
                                    [showHeader]="false"
                                  ></app-co-host-modal>
                                </ng-container>
                              </ng-container>

                              <ng-container *ngSwitchCase="'mediaSettings'">
                                <ng-container
                                  *appWithOverride="
                                    'mediaSettingsModal';
                                    default: MediaSettingsModalComponentRef;
                                    props: sidebarMediaSettingsModalOverrideProps
                                  "
                                >
                                  <app-media-settings-modal
                                    [backgroundColor]="'transparent'"
                                    [contentStyle]="sidebarEmbeddedModalContentStyle"
                                    [isMediaSettingsModalVisible]="true"
                                    [onMediaSettingsClose]="onMediaSettingsClose"
                                    [parameters]="mediaSFUParameters"
                                    [onOpenBackgroundSidebar]="openSidebarBackground"
                                    [renderMode]="'inline'"
                                    [showHeader]="false"
                                  ></app-media-settings-modal>
                                </ng-container>
                              </ng-container>

                              <ng-container *ngSwitchCase="'background'">
                                <ng-container
                                  *appWithOverride="
                                    'backgroundModal';
                                    default: BackgroundModalComponentRef;
                                    props: sidebarBackgroundModalOverrideProps
                                  "
                                >
                                  <app-background-modal
                                    [isVisible]="true"
                                    [backgroundColor]="'transparent'"
                                    [isDarkMode]="modernMenuDarkMode.value"
                                    [onClose]="onBackgroundClose"
                                    [parameters]="mediaSFUParameters"
                                    [contentStyle]="sidebarEmbeddedModalContentStyle"
                                    [renderMode]="'inline'"
                                    [showHeader]="false"
                                  ></app-background-modal>
                                </ng-container>
                              </ng-container>

                              <ng-container *ngSwitchCase="'displaySettings'">
                                <ng-container
                                  *appWithOverride="
                                    'displaySettingsModal';
                                    default: DisplaySettingsModalComponentRef;
                                    props: sidebarDisplaySettingsModalOverrideProps
                                  "
                                >
                                  <app-display-settings-modal
                                    [backgroundColor]="'transparent'"
                                    [contentStyle]="sidebarEmbeddedModalContentStyle"
                                    [isDisplaySettingsModalVisible]="true"
                                    [onDisplaySettingsClose]="onDisplaySettingsClose"
                                    [parameters]="mediaSFUParameters"
                                    [renderMode]="'inline'"
                                    [showHeader]="false"
                                  ></app-display-settings-modal>
                                </ng-container>
                              </ng-container>

                              <ng-container *ngSwitchCase="'poll'">
                                <ng-container
                                  *appWithOverride="
                                    'pollModal';
                                    default: PollModalComponentRef;
                                    props: sidebarPollModalOverrideProps
                                  "
                                >
                                  <app-poll-modal
                                    [backgroundColor]="'transparent'"
                                    [contentStyle]="sidebarEmbeddedModalContentStyle"
                                    [isPollModalVisible]="true"
                                    [onClose]="onPollClose"
                                    [member]="member.value"
                                    [islevel]="islevel.value"
                                    [polls]="polls.value"
                                    [poll]="poll.value"
                                    [socket]="socket.value"
                                    [roomName]="roomName.value"
                                    [showAlert]="showAlert"
                                    [updateIsPollModalVisible]="updateIsPollModalVisible"
                                    [handleCreatePoll]="handleCreatePoll.handleCreatePoll"
                                    [handleEndPoll]="handleEndPoll.handleEndPoll"
                                    [handleVotePoll]="handleVotePoll.handleVotePoll"
                                    [renderMode]="'inline'"
                                    [showHeader]="false"
                                  ></app-poll-modal>
                                </ng-container>
                              </ng-container>

                              <ng-container *ngSwitchCase="'breakoutRooms'">
                                <ng-container
                                  *appWithOverride="
                                    'breakoutRoomsModal';
                                    default: BreakoutRoomsModalComponentRef;
                                    props: sidebarBreakoutRoomsModalOverrideProps
                                  "
                                >
                                  <app-breakout-rooms-modal
                                    [isVisible]="true"
                                    [backgroundColor]="'transparent'"
                                    [isDarkMode]="modernMenuDarkMode.value"
                                    [onBreakoutRoomsClose]="onBreakoutRoomsClose"
                                    [parameters]="mediaSFUParameters"
                                    [contentStyle]="sidebarEmbeddedModalContentStyle"
                                    [renderMode]="'inline'"
                                    [showHeader]="false"
                                  ></app-breakout-rooms-modal>
                                </ng-container>
                              </ng-container>

                              <ng-container *ngSwitchCase="'configureWhiteboard'">
                                <ng-container
                                  *appWithOverride="
                                    'configureWhiteboardModal';
                                    default: ConfigureWhiteboardModalComponentRef;
                                    props: sidebarConfigureWhiteboardModalOverrideProps
                                  "
                                >
                                  <app-configure-whiteboard-modal
                                    [isVisible]="true"
                                    [backgroundColor]="'transparent'"
                                    [isDarkMode]="modernMenuDarkMode.value"
                                    [onConfigureWhiteboardClose]="onConfigureWhiteboardClose"
                                    [parameters]="mediaSFUParameters"
                                    [contentStyle]="sidebarEmbeddedModalContentStyle"
                                    [renderMode]="'inline'"
                                    [showHeader]="false"
                                  ></app-configure-whiteboard-modal>
                                </ng-container>
                              </ng-container>

                              <ng-container *ngSwitchDefault>
                                <div
                                  [style.padding]="'16px 18px'"
                                  [style.border-radius]="'20px'"
                                  [style.background]="'color-mix(in srgb, var(--ms-modern-panel-surface) 84%, transparent)'"
                                  [style.border]="'1px solid var(--ms-modern-border-subtle)'"
                                  [style.color]="'var(--ms-modern-text-primary)'"
                                  [style.line-height]="'1.65'"
                                >
                                  {{ sidebarPlaceholderCopy() }}
                                </div>
                              </ng-container>
                        </ng-container>
                  </app-modern-sidebar-panel>
                </app-main-aspect-component>
              </ng-container>

              <ng-container
                *appWithOverride="
                  'subAspect';
                  default: SubAspectComponentRef;
                  props: subAspectOverrideProps
                "
              >
                <app-sub-aspect-component
                  [backgroundColor]="roomSurfaceColor()"
                  [showControls]="eventType.value === 'webinar' || eventType.value === 'conference'"
                  [containerWidthFraction]="subAspectWidthFraction()"
                  [defaultFractionSub]="controlHeight.value"
                >
                  <ng-container
                    *appWithOverride="
                      'controlButtons';
                      default: ControlButtonsComponentRef;
                      props: controlButtonsOverrideProps
                    "
                  >
                    <app-control-buttons-component
                      [buttons]="controlButtons"
                      [isDarkMode]="modernMenuDarkMode.value"
                      [buttonColor]="controlStripTextColor()"
                      [buttonBackgroundColor]="{
                        default: 'transparent',
                        pressed: 'transparent'
                      }"
                      [alignment]="'space-between'"
                      [vertical]="false"
                      [buttonsContainerStyle]="{
                        width: '100%',
                        marginTop: '0',
                        marginBottom: '0',
                        backgroundColor: 'transparent'
                      }"
                    ></app-control-buttons-component>
                  </ng-container>
                </app-sub-aspect-component>
              </ng-container>
            </app-main-container-component>
          </ng-container>
        </ng-container>
      </ng-template>

      <ng-container *ngIf="hasStandardUI && !customMainComponent">
      <app-modern-menu-modal
        *appWithOverride="
          'menuModal';
          default: MenuModalComponentRef;
          props: menuModalOverrideProps
        "
        [isVisible]="isMenuModalVisible.value"
        [isDarkMode]="modernMenuDarkMode.value"
        [onToggleTheme]="updateModernThemeDarkMode"
        [onClose]="onCloseMenuModal"
        [onBack]="sidebarNavigateBack"
        [customButtons]="customMenuButtons"
        [roomName]="roomName.value"
        [adminPasscode]="adminPasscode.value"
        [islevel]="islevel.value"
        [eventType]="eventType.value"
        [localLink]="localLink"
        [title]="sidebarTitle()"
        [showHeader]="mobileMenuUsesSharedHeader()"
        [showBackButton]="mobileMenuShowsBackButton()"
        [backLabel]="sidebarBackLabel()"
        [showDefaultSections]="mobileMenuShellContent() === 'menu'"
      >
        <ng-container [ngSwitch]="mobileMenuShellContent()">
          <ng-container *ngSwitchCase="'eventSettings'">
            <app-event-settings-modal
              [isEventSettingsModalVisible]="true"
              [isDarkMode]="modernMenuDarkMode.value"
              [onEventSettingsClose]="onEventSettingsClose"
              [audioSetting]="audioSetting.value"
              [videoSetting]="videoSetting.value"
              [screenshareSetting]="screenshareSetting.value"
              [chatSetting]="chatSetting.value"
              [updateAudioSetting]="updateAudioSetting"
              [updateVideoSetting]="updateVideoSetting"
              [updateScreenshareSetting]="updateScreenshareSetting"
              [updateChatSetting]="updateChatSetting"
              [updateIsSettingsModalVisible]="updateIsSettingsModalVisible"
              [roomName]="roomName.value"
              [socket]="socket.value"
              [showAlert]="showAlert"
              [backgroundColor]="'transparent'"
              [contentStyle]="sidebarEmbeddedModalContentStyle"
              [showHeader]="false"
              [renderMode]="'inline'"
            ></app-event-settings-modal>
          </ng-container>

          <ng-container *ngSwitchCase="'shareEvent'">
            <app-share-event-modal
              [isShareEventModalVisible]="true"
              [isDarkMode]="modernMenuDarkMode.value"
              [onShareEventClose]="onShareEventClose"
              [roomName]="roomName.value"
              [islevel]="islevel.value"
              [adminPasscode]="adminPasscode.value"
              [eventType]="eventType.value"
              [localLink]="localLink"
              [contentStyle]="sidebarEmbeddedModalContentStyle"
              [showHeader]="false"
              [renderMode]="'inline'"
            ></app-share-event-modal>
          </ng-container>

          <ng-container *ngSwitchCase="'translation'">
            <app-translation-settings-modal
              [isVisible]="true"
              [onClose]="onTranslationSettingsClose"
              [isDarkMode]="modernMenuDarkMode.value"
              [translationSupported]="translationSupported.value"
              [translationConfig]="translationConfig.value"
              [member]="member.value"
              [islevel]="islevel.value"
              [audioProducerId]="audioProducer.value?.id ?? null"
              [participants]="participants.value"
              [mySpokenLanguage]="mySpokenLanguage.value"
              [mySpokenLanguageEnabled]="mySpokenLanguageEnabled.value"
              [myDefaultOutputLanguage]="myDefaultOutputLanguage.value"
              [myDefaultListenLanguage]="myDefaultListenLanguage.value"
              [listenPreferences]="listenPreferences.value"
              [availableTranslationChannels]="availableTranslationChannels.value"
              [updateMySpokenLanguage]="updateMySpokenLanguage"
              [updateMySpokenLanguageEnabled]="updateMySpokenLanguageEnabled"
              [updateMyDefaultOutputLanguage]="updateMyDefaultOutputLanguage"
              [updateMyDefaultListenLanguage]="updateMyDefaultListenLanguage"
              [updateListenPreferences]="updateListenPreferences"
              [socket]="socket.value"
              [roomName]="roomName.value"
              [showAlert]="showAlert"
              [showSubtitlesOnCards]="liveSubtitleService.getShowSubtitlesOnCards()"
              [updateShowSubtitlesOnCards]="updateShowSubtitlesOnCards"
              [canUsePersonalTranslation]="canUsePersonalTranslation"
              [personalTranslationUsername]="personalTranslationUsername"
              [contentStyle]="sidebarEmbeddedModalContentStyle"
              [renderMode]="'inline'"
            ></app-translation-settings-modal>
          </ng-container>

          <ng-container *ngSwitchCase="'requests'">
            <app-requests-modal
              [backgroundColor]="'transparent'"
              [contentStyle]="sidebarEmbeddedModalContentStyle"
              [isRequestsModalVisible]="true"
              [onRequestClose]="onRequestClose"
              [requestCounter]="requestCounter.value"
              [onRequestFilterChange]="onRequestFilterChange"
              [updateRequestList]="updateRequestList"
              [requestList]="filteredRequestList.value"
              [roomName]="roomName.value"
              [socket]="socket.value"
              [parameters]="mediaSFUParameters"
              [showHeader]="false"
              [renderMode]="'inline'"
            ></app-requests-modal>
          </ng-container>

          <ng-container *ngSwitchCase="'waiting'">
            <app-waiting-room-modal
              [backgroundColor]="'transparent'"
              [contentStyle]="sidebarEmbeddedModalContentStyle"
              [isWaitingModalVisible]="true"
              [onWaitingRoomClose]="onWaitingRoomClose"
              [waitingRoomCounter]="waitingRoomCounter.value"
              [onWaitingRoomFilterChange]="onWaitingRoomFilterChange"
              [waitingRoomList]="filteredWaitingRoomList.value"
              [updateWaitingList]="updateWaitingRoomList"
              [roomName]="roomName.value"
              [socket]="socket.value"
              [parameters]="waitingRoomModalOverrideProps().parameters"
              [showHeader]="false"
              [renderMode]="'inline'"
            ></app-waiting-room-modal>
          </ng-container>

          <ng-container *ngSwitchCase="'coHost'">
            <app-co-host-modal
              [backgroundColor]="'transparent'"
              [contentStyle]="sidebarEmbeddedModalContentStyle"
              [isCoHostModalVisible]="true"
              [onCoHostClose]="onCoHostClose"
              [coHostResponsibility]="coHostResponsibility.value"
              [participants]="participants.value"
              [currentCohost]="coHost.value"
              [roomName]="roomName.value"
              [showAlert]="showAlert"
              [updateCoHostResponsibility]="updateCoHostResponsibility"
              [updateCoHost]="updateCoHost"
              [updateIsCoHostModalVisible]="updateIsCoHostModalVisible"
              [socket]="socket.value"
              [showHeader]="false"
              [renderMode]="'inline'"
            ></app-co-host-modal>
          </ng-container>

          <ng-container *ngSwitchCase="'mediaSettings'">
            <app-media-settings-modal
              [backgroundColor]="'transparent'"
              [contentStyle]="sidebarEmbeddedModalContentStyle"
              [isMediaSettingsModalVisible]="true"
              [onMediaSettingsClose]="onMediaSettingsClose"
              [parameters]="mediaSFUParameters"
              [onOpenBackgroundSidebar]="openSidebarBackground"
              [showHeader]="false"
              [renderMode]="'inline'"
            ></app-media-settings-modal>
          </ng-container>

          <ng-container *ngSwitchCase="'background'">
            <app-background-modal
              [isVisible]="true"
              [backgroundColor]="'transparent'"
              [isDarkMode]="modernMenuDarkMode.value"
              [onClose]="onBackgroundClose"
              [parameters]="mediaSFUParameters"
              [contentStyle]="sidebarEmbeddedModalContentStyle"
              [renderMode]="'inline'"
            ></app-background-modal>
          </ng-container>

          <ng-container *ngSwitchCase="'displaySettings'">
            <app-display-settings-modal
              [backgroundColor]="'transparent'"
              [contentStyle]="sidebarEmbeddedModalContentStyle"
              [isDisplaySettingsModalVisible]="true"
              [onDisplaySettingsClose]="onDisplaySettingsClose"
              [parameters]="mediaSFUParameters"
              [showHeader]="false"
              [renderMode]="'inline'"
            ></app-display-settings-modal>
          </ng-container>

          <ng-container *ngSwitchCase="'recording'">
            <app-recording-modal
              [backgroundColor]="'transparent'"
              [contentStyle]="sidebarEmbeddedModalContentStyle"
              [isRecordingModalVisible]="true"
              [onClose]="onRecordingClose"
              [startRecording]="startRecording.startRecording"
              [confirmRecording]="confirmRecording.confirmRecording"
              [parameters]="mediaSFUParameters"
              [showHeader]="false"
              [renderMode]="'inline'"
            ></app-recording-modal>
          </ng-container>

          <ng-container *ngSwitchCase="'poll'">
            <app-poll-modal
              [backgroundColor]="'transparent'"
              [contentStyle]="sidebarEmbeddedModalContentStyle"
              [isPollModalVisible]="true"
              [onClose]="onPollClose"
              [member]="member.value"
              [islevel]="islevel.value"
              [polls]="polls.value"
              [poll]="poll.value"
              [socket]="socket.value"
              [roomName]="roomName.value"
              [showAlert]="showAlert"
              [updateIsPollModalVisible]="updateIsPollModalVisible"
              [handleCreatePoll]="handleCreatePoll.handleCreatePoll"
              [handleEndPoll]="handleEndPoll.handleEndPoll"
              [handleVotePoll]="handleVotePoll.handleVotePoll"
              [showHeader]="false"
              [renderMode]="'inline'"
            ></app-poll-modal>
          </ng-container>

          <ng-container *ngSwitchCase="'breakoutRooms'">
            <app-breakout-rooms-modal
              [isVisible]="true"
              [backgroundColor]="'transparent'"
              [isDarkMode]="modernMenuDarkMode.value"
              [onBreakoutRoomsClose]="onBreakoutRoomsClose"
              [parameters]="mediaSFUParameters"
              [contentStyle]="sidebarEmbeddedModalContentStyle"
              [renderMode]="'inline'"
            ></app-breakout-rooms-modal>
          </ng-container>

          <ng-container *ngSwitchCase="'configureWhiteboard'">
            <app-configure-whiteboard-modal
              [isVisible]="true"
              [backgroundColor]="'transparent'"
              [isDarkMode]="modernMenuDarkMode.value"
              [onConfigureWhiteboardClose]="onConfigureWhiteboardClose"
              [parameters]="mediaSFUParameters"
              [contentStyle]="sidebarEmbeddedModalContentStyle"
              [renderMode]="'inline'"
            ></app-configure-whiteboard-modal>
          </ng-container>
        </ng-container>
      </app-modern-menu-modal>

      <app-event-settings-modal
        *appWithOverride="
          'eventSettingsModal';
          default: EventSettingsModalComponentRef;
          props: eventSettingsModalOverrideProps
        "
        [isEventSettingsModalVisible]="isSettingsModalVisible.value"
        [isDarkMode]="modernMenuDarkMode.value"
        [onEventSettingsClose]="onEventSettingsClose"
        [audioSetting]="audioSetting.value"
        [videoSetting]="videoSetting.value"
        [screenshareSetting]="screenshareSetting.value"
        [chatSetting]="chatSetting.value"
        [updateAudioSetting]="updateAudioSetting"
        [updateVideoSetting]="updateVideoSetting"
        [updateScreenshareSetting]="updateScreenshareSetting"
        [updateChatSetting]="updateChatSetting"
        [updateIsSettingsModalVisible]="updateIsSettingsModalVisible"
        [roomName]="roomName.value"
        [socket]="socket.value"
        [showAlert]="showAlert"
      ></app-event-settings-modal>

      <app-translation-settings-modal
        *appWithOverride="
          'translationSettingsModal';
          default: TranslationSettingsModalComponentRef;
          props: translationSettingsModalOverrideProps
        "
        [isVisible]="isTranslationSettingsModalVisible.value"
        [onClose]="onTranslationSettingsClose"
        [isDarkMode]="modernMenuDarkMode.value"
        [translationSupported]="translationSupported.value"
        [translationConfig]="translationConfig.value"
        [member]="member.value"
        [islevel]="islevel.value"
        [audioProducerId]="audioProducer.value?.id ?? null"
        [participants]="participants.value"
        [mySpokenLanguage]="mySpokenLanguage.value"
        [mySpokenLanguageEnabled]="mySpokenLanguageEnabled.value"
        [myDefaultOutputLanguage]="myDefaultOutputLanguage.value"
        [myDefaultListenLanguage]="myDefaultListenLanguage.value"
        [listenPreferences]="listenPreferences.value"
        [availableTranslationChannels]="availableTranslationChannels.value"
        [updateMySpokenLanguage]="updateMySpokenLanguage"
        [updateMySpokenLanguageEnabled]="updateMySpokenLanguageEnabled"
        [updateMyDefaultOutputLanguage]="updateMyDefaultOutputLanguage"
        [updateMyDefaultListenLanguage]="updateMyDefaultListenLanguage"
        [updateListenPreferences]="updateListenPreferences"
        [socket]="socket.value"
        [roomName]="roomName.value"
        [showAlert]="showAlert"
        [showSubtitlesOnCards]="liveSubtitleService.getShowSubtitlesOnCards()"
        [updateShowSubtitlesOnCards]="updateShowSubtitlesOnCards"
        [canUsePersonalTranslation]="canUsePersonalTranslation"
        [personalTranslationUsername]="personalTranslationUsername"
      ></app-translation-settings-modal>

      <app-requests-modal
        *appWithOverride="
          'requestsModal';
          default: RequestsModalComponentRef;
          props: requestsModalOverrideProps
        "
        [backgroundColor]="roomModalSurfaceColor()"
        [isRequestsModalVisible]="isRequestsModalVisible.value"
        [onRequestClose]="onRequestClose"
        [requestCounter]="requestCounter.value"
        [onRequestFilterChange]="onRequestFilterChange"
        [updateRequestList]="updateRequestList"
        [requestList]="filteredRequestList.value"
        [roomName]="roomName.value"
        [socket]="socket.value"
        [parameters]="mediaSFUParameters"
      ></app-requests-modal>

      <app-waiting-room-modal
        *appWithOverride="
          'waitingRoomModal';
          default: WaitingRoomModalComponentRef;
          props: waitingRoomModalOverrideProps
        "
        [backgroundColor]="roomModalSurfaceColor()"
        [isWaitingModalVisible]="isWaitingModalVisible.value"
        [onWaitingRoomClose]="onWaitingRoomClose"
        [waitingRoomCounter]="waitingRoomCounter.value"
        [onWaitingRoomFilterChange]="onWaitingRoomFilterChange"
        [waitingRoomList]="filteredWaitingRoomList.value"
        [updateWaitingList]="updateWaitingRoomList"
        [roomName]="roomName.value"
        [socket]="socket.value"
        [parameters]="{
                      filteredWaitingRoomList: waitingRoomList.value,
                      getUpdatedAllParams: getUpdatedAllParams,
                    }"
      ></app-waiting-room-modal>

      <app-co-host-modal
        *appWithOverride="
          'coHostModal';
          default: CoHostModalComponentRef;
          props: coHostModalOverrideProps
        "
        [backgroundColor]="roomModalSurfaceColor()"
        [isCoHostModalVisible]="isCoHostModalVisible.value"
        [onCoHostClose]="onCoHostClose"
        [coHostResponsibility]="coHostResponsibility.value"
        [participants]="participants.value"
        [currentCohost]="coHost.value"
        [roomName]="roomName.value"
        [showAlert]="showAlert"
        [updateCoHostResponsibility]="updateCoHostResponsibility"
        [updateCoHost]="updateCoHost"
        [updateIsCoHostModalVisible]="updateIsCoHostModalVisible"
        [socket]="socket.value"
      ></app-co-host-modal>

      <app-media-settings-modal
        *appWithOverride="
          'mediaSettingsModal';
          default: MediaSettingsModalComponentRef;
          props: mediaSettingsModalOverrideProps
        "
        [backgroundColor]="roomAccentSurfaceColor()"
        [isMediaSettingsModalVisible]="isMediaSettingsModalVisible.value"
        [onMediaSettingsClose]="onMediaSettingsClose"
        [parameters]="mediaSFUParameters"
      ></app-media-settings-modal>

      <app-participants-modal
        *appWithOverride="
          'participantsModal';
          default: ParticipantsModalComponentRef;
          props: participantsModalOverrideProps
        "
        [backgroundColor]="roomModalSurfaceColor()"
        [isParticipantsModalVisible]="isParticipantsModalVisible.value"
        [onParticipantsClose]="onParticipantsClose"
        [participantsCounter]="participantsCounter.value"
        [onParticipantsFilterChange]="onParticipantsFilterChange"
        [parameters]="{
              updateParticipants: updateParticipants,
              filteredParticipants: filteredParticipants.value,
              updateIsParticipantsModalVisible: updateIsParticipantsModalVisible,
              updateDirectMessageDetails: updateDirectMessageDetails,
              updateStartDirectMessage: updateStartDirectMessage,
              updateIsMessagesModalVisible: updateIsMessagesModalVisible,
              showAlert: showAlert,
              participants: filteredParticipants.value,
              roomName: roomName.value,
              islevel: islevel.value,
              member: member.value,
              coHostResponsibility: coHostResponsibility.value,
              coHost: coHost.value,
              eventType: eventType.value,
              startDirectMessage: startDirectMessage.value,
              directMessageDetails: directMessageDetails.value,
              socket: socket.value,
              getUpdatedAllParams: getUpdatedAllParams,
            }"
      ></app-participants-modal>

      <app-display-settings-modal
        *appWithOverride="
          'displaySettingsModal';
          default: DisplaySettingsModalComponentRef;
          props: displaySettingsModalOverrideProps
        "
        [backgroundColor]="roomModalSurfaceColor()"
        [isDisplaySettingsModalVisible]="isDisplaySettingsModalVisible.value"
        [onDisplaySettingsClose]="onDisplaySettingsClose"
        [parameters]="mediaSFUParameters"
      ></app-display-settings-modal>

      <app-recording-modal
        *appWithOverride="
          'recordingModal';
          default: RecordingModalComponentRef;
          props: recordingModalOverrideProps
        "
        [backgroundColor]="roomModalSurfaceColor()"
        [isRecordingModalVisible]="isRecordingModalVisible.value"
        [onClose]="onRecordingClose"
        [startRecording]="startRecording.startRecording"
        [confirmRecording]="confirmRecording.confirmRecording"
        [parameters]="mediaSFUParameters"
      ></app-recording-modal>

      <app-messages-modal
        *appWithOverride="
          'messagesModal';
          default: MessagesModalComponentRef;
          props: messagesModalOverrideProps
        "
        [backgroundColor]="modernMenuDarkMode.value ? 'rgba(15, 27, 49, 0.96)' : eventType.value === 'webinar' || eventType.value === 'conference' ? '#f5f5f5' : 'rgba(255, 255, 255, 0.25)'"
        [isMessagesModalVisible]="isMessagesModalVisible.value"
        [onMessagesClose]="onMessagesClose"
        [messages]="messages.value"
        [eventType]="eventType.value"
        [member]="member.value"
        [islevel]="islevel.value"
        [coHostResponsibility]="coHostResponsibility.value"
        [coHost]="coHost.value"
        [startDirectMessage]="startDirectMessage.value"
        [directMessageDetails]="directMessageDetails.value"
        [updateStartDirectMessage]="updateStartDirectMessage"
        [updateDirectMessageDetails]="updateDirectMessageDetails"
        [showAlert]="showAlert"
        [roomName]="roomName.value"
        [socket]="socket.value"
        [chatSetting]="chatSetting.value"
      ></app-messages-modal>

      <app-confirm-exit-modal
        *appWithOverride="
          'confirmExitModal';
          default: ConfirmExitModalComponentRef;
          props: confirmExitModalOverrideProps
        "
        [backgroundColor]="roomAccentSurfaceColor()"
        [isConfirmExitModalVisible]="isConfirmExitModalVisible.value"
        [onConfirmExitClose]="onConfirmExitClose"
        [position]="'center'"
        [member]="member.value"
        [roomName]="roomName.value"
        [socket]="socket.value"
        [islevel]="islevel.value"
      ></app-confirm-exit-modal>

      <app-confirm-here-modal
        *appWithOverride="
          'confirmHereModal';
          default: ConfirmHereModalComponentRef;
          props: confirmHereModalOverrideProps
        "
        [backgroundColor]="roomModalSurfaceColor()"
        [isDarkMode]="modernMenuDarkMode.value"
        [isConfirmHereModalVisible]="isConfirmHereModalVisible.value"
        [onConfirmHereClose]="onConfirmHereClose"
        [onSuppressConfirmHere]="onSuppressConfirmHere"
        [member]="member.value"
        [roomName]="roomName.value"
        [socket]="socket.value"
      ></app-confirm-here-modal>

      <app-share-event-modal
        *appWithOverride="
          'shareEventModal';
          default: ShareEventModalComponentRef;
          props: shareEventModalOverrideProps
        "
        [isShareEventModalVisible]="isShareEventModalVisible.value"
        [isDarkMode]="modernMenuDarkMode.value"
        [onShareEventClose]="onShareEventClose"
        [roomName]="roomName.value"
        [islevel]="islevel.value"
        [adminPasscode]="adminPasscode.value"
        [eventType]="eventType.value"
        [localLink]="localLink"
      ></app-share-event-modal>

      <app-poll-modal
        *appWithOverride="
          'pollModal';
          default: PollModalComponentRef;
          props: pollModalOverrideProps
        "
        [isPollModalVisible]="isPollModalVisible.value"
        [onClose]="onPollClose"
        [member]="member.value"
        [islevel]="islevel.value"
        [polls]="polls.value"
        [poll]="poll.value"
        [socket]="socket.value"
        [roomName]="roomName.value"
        [showAlert]="showAlert"
        [updateIsPollModalVisible]="updateIsPollModalVisible"
        [handleCreatePoll]="handleCreatePoll.handleCreatePoll"
        [handleEndPoll]="handleEndPoll.handleEndPoll"
        [handleVotePoll]="handleVotePoll.handleVotePoll"
      ></app-poll-modal>

      <app-background-modal
        *appWithOverride="
          'backgroundModal';
          default: BackgroundModalComponentRef;
          props: backgroundModalOverrideProps
        "
        [isVisible]="isBackgroundModalVisible.value"
        [isDarkMode]="modernMenuDarkMode.value"
        [onClose]="onBackgroundClose"
        [parameters]="mediaSFUParameters"
      ></app-background-modal>

      <app-breakout-rooms-modal
        *appWithOverride="
          'breakoutRoomsModal';
          default: BreakoutRoomsModalComponentRef;
          props: breakoutRoomsModalOverrideProps
        "
        [isVisible]="isBreakoutRoomsModalVisible.value"
        [isDarkMode]="modernMenuDarkMode.value"
        [onBreakoutRoomsClose]="onBreakoutRoomsClose"
        [parameters]="mediaSFUParameters"
      ></app-breakout-rooms-modal>

      <app-configure-whiteboard-modal
        *appWithOverride="
          'configureWhiteboardModal';
          default: ConfigureWhiteboardModalComponentRef;
          props: configureWhiteboardModalOverrideProps
        "
        [isVisible]="isConfigureWhiteboardModalVisible.value"
        [isDarkMode]="modernMenuDarkMode.value"
        [onConfigureWhiteboardClose]="onConfigureWhiteboardClose"
        [parameters]="mediaSFUParameters"
      ></app-configure-whiteboard-modal>

      <app-screenboard-modal
        *appWithOverride="
          'screenboardModal';
          default: ScreenboardModalComponentRef;
          props: screenboardModalOverrideProps
        "
        [backgroundColor]="roomModalSurfaceColor()"
        [isVisible]="isScreenboardModalVisible.value"
        [onClose]="onScreenboardClose"
        [parameters]="mediaSFUParameters"
      ></app-screenboard-modal>

      <ng-container
        *appWithOverride="'alert'; default: AlertComponentRef; props: alertOverrideProps"
      >
        <app-modern-alert-component
          [visible]="alertVisible.value"
          [message]="alertMessage.value"
          [type]="alertType.value"
          [position]="alertPosition.value"
          [duration]="alertDuration.value"
          [onHide]="onAlertHide"
          [isDarkMode]="modernMenuDarkMode.value"
        ></app-modern-alert-component>
      </ng-container>

      <ng-container
        *appWithOverride="'loadingModal'; default: LoadingModalComponentRef; props: loadingModalOverrideProps"
      >
        <app-modern-loading-modal
          [isVisible]="isLoadingModalVisible.value"
          [isDarkMode]="modernMenuDarkMode.value"
        ></app-modern-loading-modal>
      </ng-container>
    </ng-container>
    </div>

    <!-- Prejoin page for custom component (when not validated) -->
    <ng-container *ngIf="customMainComponent && !validated.value">
      <ng-container
        *ngComponentOutlet="
          PrejoinPageComponent.component;
          injector: PrejoinPageComponent.injector
        "
      >
      </ng-container>
    </ng-container>
    </ng-template>

    <ng-container
      *ngIf="!renderUIExternally"
      [ngTemplateOutlet]="standardUiTemplate"
    ></ng-container>
  `,
  styles: [
    `
      .MediaSFU {
        height: 100vh;
        width: 100vw;
        max-width: 100vw;
        max-height: 100vh;
        overflow: hidden;
      }
    `,
  ],
  providers: [CookieService]
})
export class MediasfuGeneric implements OnInit, OnDestroy {
  @ViewChild('standardUiTemplate', { static: true })
  standardUiTemplate!: TemplateRef<unknown>;

  @Input()
  PrejoinPage: any = WelcomePage;
  @Input() localLink = '';
  @Input() connectMediaSFU = true;
  @Input() credentials: { apiUserName: string; apiKey: string } = { apiUserName: '', apiKey: '' };
  @Input() useLocalUIMode = false;

  /**
   * Screen-share audio: `ask` (default) offers "Screen + audio" before the browser's picker, `always` requests the
   * audio without asking, `never` shares video only. Applies only when the media server supports screen audio and
   * the browser can capture it (Chromium desktop).
   */
  @Input('screenAudioMode') set screenAudioModeInput(value: ScreenAudioMode | undefined) {
    if (value) this.screenAudioMode.next(value);
  }

  /** Set to `false` to never share the audio of a shared tab or screen. Default `true`. */
  @Input('screenAudioEnabled') set screenAudioEnabledInput(value: boolean | undefined) {
    if (typeof value === 'boolean') this.screenAudioEnabled.next(value);
  }

  /** Replaces the "Share audio too?" dialog. Resolve with `audio`, `video` (screen only) or `null` (cancel the share). */
  @Input() screenAudioPrompt?: () => Promise<ScreenAudioChoice>;
  @Input() seedData?: SeedData;
  @Input() useSeed = false;
  @Input() imgSrc = 'https://mediasfu.com/images/logo192.png';
  @Input() sourceParameters: { [key: string]: any } = {};
  @Input() updateSourceParameters? = (data: { [key: string]: any }) => { };
  @Input() returnUI? = true;
  /**
   * Keeps this component as the sole room engine while allowing
   * ModernMediasfuGenericHeadComponent to instantiate its exact declared UI.
   */
  @Input() renderUIExternally = false;

  get hasStandardUI(): boolean {
    return this.returnUI !== false || this.renderUIExternally;
  }

  /**
   * Emitted whenever the media graph changes — new/lost streams, a local track
   * toggling, screen share starting, consumers changing. Reasons are coalesced
   * into one microtask-deferred emit per tick.
   *
   * The reliable way for a [returnUI]="false" surface to re-read media without
   * polling.
   */
  @Output() mediaChanged = new EventEmitter<{ reasons: string[]; parameters: any }>();
  @Input() simulcastOff = false;
  @Input() roomCapacity?: number;
  @Input() noUIPreJoinOptions?: CreateMediaSFURoomOptions | JoinMediaSFURoomOptions;
  @Input() joinMediaSFURoom?: JoinRoomOnMediaSFUType;
  @Input() createMediaSFURoom?: CreateRoomOnMediaSFUType;
  @Input() containerWidthFraction = 1;
  @Input() containerHeightFraction = 1;
  @Input() canUsePersonalTranslation = false;
  @Input() personalTranslationUsername?: string;

  // Custom component inputs
  @Input() customVideoCard?: any;
  @Input() customAudioCard?: any;
  @Input() customMiniCard?: any;
  @Input() customMainComponent?: any;

  // UI override inputs
  @Input() containerStyle?: Record<string, any>;
  @Input() uiOverrides?: MediasfuUICustomOverrides;

  rootContainerStyle = (): Record<string, any> => ({
    width: this.containerWidthFraction < 1 ? '100%' : '100vw',
    maxWidth: this.containerWidthFraction < 1 ? '100%' : '100vw',
    height: this.containerHeightFraction < 1 ? '100%' : '100vh',
    maxHeight: this.containerHeightFraction < 1 ? '100%' : '100vh',
    ...this.containerStyle,
  });

  title = 'MediaSFU-Generic';

  protected get mainContentHeightFraction(): number {
    return resolveEmbeddedControlFractions({
      containerHeightFraction: this.containerHeightFraction,
      controlViewportFraction: this.controlHeight.value,
      showControls:
        this.eventType.value === 'webinar' || this.eventType.value === 'conference',
    }).mainFraction;
  }

  protected readonly MainContainerComponentRef = MainContainerComponent;
  protected readonly MainAspectComponentRef = MainAspectComponent;
  protected readonly MainScreenComponentRef = MainScreenComponent;
  protected readonly MainGridComponentRef = MainGridComponent;
  protected readonly OtherGridComponentRef = OtherGridComponent;
  protected readonly FlexibleVideoComponentRef = FlexibleVideo;
  protected readonly WhiteboardComponentRef = Whiteboard;
  protected readonly PaginationComponentRef = ModernPaginationComponent;
  protected readonly AudioGridComponentRef = AudioGrid;
  protected readonly FlexibleGridComponentRef = FlexibleGrid;
  protected readonly SubAspectComponentRef = SubAspectComponent;
  protected readonly ControlButtonsComponentRef = ControlButtonsComponent;
  protected readonly ControlButtonsTouchComponentRef = ControlButtonsComponentTouch;
  protected readonly ControlButtonsAltComponentRef = ControlButtonsAltComponent;
  protected readonly AlertComponentRef = ModernAlertComponent;
  protected readonly MenuModalComponentRef = ModernMenuModalComponent;
  protected readonly SidebarMenuModalComponentRef = ModernMenuModalComponent;
  protected readonly EventSettingsModalComponentRef = ModernEventSettingsModalComponent;
  protected readonly TranslationSettingsModalComponentRef = TranslationSettingsModal;
  protected readonly RequestsModalComponentRef = ModernRequestsModalComponent;
  protected readonly WaitingRoomModalComponentRef = ModernWaitingRoomModalComponent;
  protected readonly CoHostModalComponentRef = ModernCoHostModalComponent;
  protected readonly MediaSettingsModalComponentRef = ModernMediaSettingsModalComponent;
  protected readonly ParticipantsModalComponentRef = ModernParticipantsModalComponent;
  protected readonly MessagesModalComponentRef = ModernMessagesModalComponent;
  protected readonly DisplaySettingsModalComponentRef = ModernDisplaySettingsModalComponent;
  protected readonly ConfirmExitModalComponentRef = ModernConfirmExitModalComponent;
  protected readonly ConfirmHereModalComponentRef = ModernConfirmHereModalComponent;
  protected readonly ShareEventModalComponentRef = ModernShareEventModalComponent;
  protected readonly RecordingModalComponentRef = ModernRecordingModalComponent;
  protected readonly PollModalComponentRef = ModernPollModalComponent;
  protected readonly BackgroundModalComponentRef = BackgroundModal;
  protected readonly BreakoutRoomsModalComponentRef = BreakoutRoomsModal;
  protected readonly ConfigureWhiteboardModalComponentRef = ConfigureWhiteboardModal;
  protected readonly ScreenboardModalComponentRef = ScreenboardModal;
  protected readonly ScreenboardComponentRef = Screenboard;
  protected readonly LoadingModalComponentRef = ModernLoadingModalComponent;

  mainContainerOverrideProps = () => ({
    containerWidthFraction: this.containerWidthFraction,
    containerHeightFraction: this.containerHeightFraction,
    containerStyle: this.containerStyle,
    controlHeight: this.controlHeight.value,
    eventType: this.eventType.value,
    parameters: this.mediaSFUParameters,
  });

  roomSurfaceColor = (): string =>
    this.modernMenuDarkMode.value
      ? 'rgba(9, 18, 32, 0.98)'
      : 'rgba(217, 227, 234, 0.99)';

  roomModalSurfaceColor = (): string =>
    this.modernMenuDarkMode.value
      ? 'rgba(15, 27, 49, 0.96)'
      : 'rgba(217, 227, 234, 0.99)';

  roomAccentSurfaceColor = (): string =>
    this.modernMenuDarkMode.value
      ? 'rgba(14, 33, 45, 0.96)'
      : 'rgba(181, 233, 229, 0.97)';

  controlStripTextColor = (): string =>
    this.modernMenuDarkMode.value ? '#f8fafc' : '#10233f';

  mainAspectContainerStyle = (): Partial<CSSStyleDeclaration> => ({
    display: 'flex',
    flexDirection: 'row',
    flex: '1 1 auto',
    minWidth: '0',
    width: 'auto',
    position: 'relative',
    boxSizing: 'border-box',
  });

  mainScreenContainerStyle = (): Partial<CSSStyleDeclaration> => ({
    flex: '1 1 auto',
    minWidth: '0',
  });

  mainAspectOverrideProps = () => ({
    containerWidthFraction: this.containerWidthFraction,
    containerHeightFraction: this.containerHeightFraction,
    backgroundColor: this.roomSurfaceColor(),
    defaultFraction: 1 - this.controlHeight.value,
    showControls:
      this.eventType.value === 'webinar' ||
      this.eventType.value === 'conference',
    updateIsWideScreen: this.updateIsWideScreen,
    updateIsMediumScreen: this.updateIsMediumScreen,
    updateIsSmallScreen: this.updateIsSmallScreen,
    containerStyle: this.mainAspectContainerStyle(),
    parameters: this.mediaSFUParameters,
  });

  mainScreenOverrideProps = () => ({
    doStack: true,
    mainSize: this.mainHeightWidth.value,
    defaultFraction: 1 - this.controlHeight.value,
    showControls:
      this.eventType.value === 'webinar' ||
      this.eventType.value === 'conference',
    containerWidthFraction: this.containerWidthFraction,
    containerHeightFraction: this.containerHeightFraction,
    containerStyle: this.mainScreenContainerStyle(),
    updateComponentSizes: this.updateComponentSizes,
    parameters: this.mediaSFUParameters,
  });

  mainGridOverrideProps = () => ({
    height: this.componentSizes.value.mainHeight,
    width: this.componentSizes.value.mainWidth,
    backgroundColor: this.roomSurfaceColor(),
    mainSize: this.mainHeightWidth.value,
    showAspect: this.mainHeightWidth.value > 0,
    timeBackgroundColor: this.recordState.value,
    meetingProgressTime: this.meetingProgressTime.value,
    parameters: this.mediaSFUParameters,
  });

  flexibleVideoOverrideProps = () => ({
    customWidth: this.componentSizes.value.mainWidth,
    customHeight: this.componentSizes.value.mainHeight,
    rows: 1,
    columns: 1,
    componentsToRender: this.mainGridStream.value,
    showAspect:
      this.mainGridStream.value.length > 0 &&
      !(this.whiteboardStarted.value && !this.whiteboardEnded.value),
    localStreamScreen: this.localStreamScreen.value ?? undefined,
    annotateScreenStream: this.annotateScreenStream.value,
    Screenboard: this.shared.value ? this.ScreenboardWidget : undefined,
    parameters: this.mediaSFUParameters,
    customVideoCard: this.customVideoCard,
    customAudioCard: this.customAudioCard,
    customMiniCard: this.customMiniCard,
  });

  whiteboardOverrideProps = () => ({
    customWidth: this.componentSizes.value.mainWidth,
    customHeight: this.componentSizes.value.mainHeight,
    parameters: this.mediaSFUParameters,
    showAspect: this.whiteboardStarted.value && !this.whiteboardEnded.value,
  });

  otherGridOverrideProps = () => ({
    height: this.componentSizes.value.otherHeight,
    width: this.componentSizes.value.otherWidth,
    backgroundColor: this.roomSurfaceColor(),
    showAspect: this.mainHeightWidth.value !== 100,
    timeBackgroundColor: this.recordState.value,
    showTimer: this.mainHeightWidth.value === 0,
    meetingProgressTime: this.meetingProgressTime.value,
    parameters: this.mediaSFUParameters,
  });

  paginationOverrideProps = () => ({
    totalPages: this.numberPages.value,
    currentUserPage: this.currentUserPage.value,
    showAspect: this.doPaginate.value,
    paginationHeight: this.paginationHeightWidth.value,
    direction: this.paginationDirection.value,
    parameters: this.mediaSFUParameters,
  });

  audioGridOverrideProps = () => ({
    componentsToRender: this.audioOnlyStreams.value,
    parameters: this.mediaSFUParameters,
  });

  flexibleGridOverrideProps = () => ({
    customWidth: this.gridSizes.value.gridWidth ?? 0,
    customHeight: this.gridSizes.value.gridHeight ?? 0,
    rows: this.gridRows.value,
    columns: this.gridCols.value,
    componentsToRender: this.otherGridStreams.value[0] ?? [],
    backgroundColor: this.roomSurfaceColor(),
    parameters: this.mediaSFUParameters,
    customVideoCard: this.customVideoCard,
    customAudioCard: this.customAudioCard,
    customMiniCard: this.customMiniCard,
  });

  flexibleGridAltOverrideProps = () => ({
    customWidth: this.gridSizes.value.altGridWidth ?? 0,
    customHeight: this.gridSizes.value.altGridHeight ?? 0,
    rows: this.altGridRows.value,
    columns: this.altGridCols.value,
    componentsToRender: this.otherGridStreams.value[1] ?? [],
    backgroundColor: this.roomSurfaceColor(),
    parameters: this.mediaSFUParameters,
    customVideoCard: this.customVideoCard,
    customAudioCard: this.customAudioCard,
    customMiniCard: this.customMiniCard,
  });

  subAspectOverrideProps = () => ({
    backgroundColor: this.roomSurfaceColor(),
    showControls:
      this.eventType.value === 'webinar' ||
      this.eventType.value === 'conference',
    containerWidthFraction: this.subAspectWidthFraction(),
    defaultFractionSub: this.controlHeight.value,
    parameters: this.mediaSFUParameters,
  });

  controlButtonsOverrideProps = () => ({
    buttons: this.controlButtons,
    isDarkMode: this.modernMenuDarkMode.value,
    buttonColor: this.controlStripTextColor(),
    buttonBackgroundColor: {
      default: 'transparent',
      pressed: 'transparent',
    },
    alignment: 'space-between',
    vertical: false,
    buttonsContainerStyle: {
      width: '100%',
      marginTop: '0',
      marginBottom: '0',
      backgroundColor: 'transparent',
    },
    parameters: this.mediaSFUParameters,
  });

  controlButtonsTouchBroadcastOverrideProps = () => ({
    buttons: this.controlBroadcastButtons,
    position: 'right',
    location: 'bottom',
    direction: 'vertical',
    showAspect: this.eventType.value === 'broadcast',
    variant: 'broadcastControls',
    parameters: this.mediaSFUParameters,
  });

  controlButtonsTouchRecordOverrideProps = () => ({
    buttons: this.recordButton,
    direction: 'horizontal',
    showAspect:
      this.eventType.value === 'broadcast' &&
      !this.showRecordButtons.value &&
      this.islevel.value === '2',
    location: 'bottom',
    position: 'middle',
    variant: 'recordSingle',
    parameters: this.mediaSFUParameters,
  });

  controlButtonsTouchRecordAltOverrideProps = () => ({
    buttons: this.recordButtons,
    direction: 'horizontal',
    showAspect:
      this.eventType.value === 'broadcast' &&
      this.showRecordButtons.value &&
      this.islevel.value === '2',
    location: 'bottom',
    position: 'middle',
    variant: 'recordActions',
    parameters: this.mediaSFUParameters,
  });

  controlButtonsTouchChatOverrideProps = () => ({
    buttons: this.controlChatButtons,
    position: 'right',
    location: 'bottom',
    direction: 'vertical',
    showAspect: this.eventType.value === 'chat',
    variant: 'chatControls',
    parameters: this.mediaSFUParameters,
  });

  menuModalOverrideProps = () => ({
    backgroundColor: '',
    isVisible: this.isMenuModalVisible.value,
    isDarkMode: this.modernMenuDarkMode.value,
    onToggleTheme: this.updateModernThemeDarkMode,
    onClose: this.onCloseMenuModal,
    customButtons: this.customMenuButtons,
    roomName: this.roomName.value,
    adminPasscode: this.adminPasscode.value,
    islevel: this.islevel.value,
    eventType: this.eventType.value,
    localLink: this.localLink,
    parameters: this.mediaSFUParameters,
  });

  sidebarMenuModalOverrideProps = () => ({
    ...this.menuModalOverrideProps(),
    backgroundColor: 'transparent',
    isVisible: true,
    onClose: this.closeSidebar,
    renderMode: 'inline' as const,
    showHeader: false,
    contentStyle: this.sidebarEmbeddedModalContentStyle,
  });

  eventSettingsModalOverrideProps = () => ({
    isEventSettingsModalVisible: this.isSettingsModalVisible.value,
    isDarkMode: this.modernMenuDarkMode.value,
    onEventSettingsClose: this.onEventSettingsClose,
    audioSetting: this.audioSetting.value,
    videoSetting: this.videoSetting.value,
    screenshareSetting: this.screenshareSetting.value,
    chatSetting: this.chatSetting.value,
    updateAudioSetting: this.updateAudioSetting,
    updateVideoSetting: this.updateVideoSetting,
    updateScreenshareSetting: this.updateScreenshareSetting,
    updateChatSetting: this.updateChatSetting,
    updateIsSettingsModalVisible: this.updateIsSettingsModalVisible,
    roomName: this.roomName.value,
    socket: this.socket.value,
    showAlert: this.showAlert,
    parameters: this.mediaSFUParameters,
  });

  translationSettingsModalOverrideProps = () => ({
    isVisible: this.isTranslationSettingsModalVisible.value,
    onClose: this.onTranslationSettingsClose,
    isDarkMode: this.modernMenuDarkMode.value,
    translationSupported: this.translationSupported.value,
    translationConfig: this.translationConfig.value,
    member: this.member.value,
    islevel: this.islevel.value,
    audioProducerId: this.audioProducer.value?.id ?? null,
    participants: this.participants.value,
    mySpokenLanguage: this.mySpokenLanguage.value,
    mySpokenLanguageEnabled: this.mySpokenLanguageEnabled.value,
    myDefaultOutputLanguage: this.myDefaultOutputLanguage.value,
    myDefaultListenLanguage: this.myDefaultListenLanguage.value,
    listenPreferences: this.listenPreferences.value,
    availableTranslationChannels: this.availableTranslationChannels.value,
    updateMySpokenLanguage: this.updateMySpokenLanguage,
    updateMySpokenLanguageEnabled: this.updateMySpokenLanguageEnabled,
    updateMyDefaultOutputLanguage: this.updateMyDefaultOutputLanguage,
    updateMyDefaultListenLanguage: this.updateMyDefaultListenLanguage,
    updateListenPreferences: this.updateListenPreferences,
    socket: this.socket.value,
    roomName: this.roomName.value,
    showAlert: this.showAlert,
    showSubtitlesOnCards: this.getShowSubtitlesOnCardsState(),
    updateShowSubtitlesOnCards: this.updateShowSubtitlesOnCards,
    canUsePersonalTranslation: this.canUsePersonalTranslation,
    personalTranslationUsername: this.personalTranslationUsername,
    parameters: this.mediaSFUParameters,
  });

  requestsModalOverrideProps = () => ({
    backgroundColor: this.roomModalSurfaceColor(),
    isRequestsModalVisible: this.isRequestsModalVisible.value,
    onRequestClose: this.onRequestClose,
    requestCounter: this.requestCounter.value,
    onRequestFilterChange: this.onRequestFilterChange,
    updateRequestList: this.updateRequestList,
    requestList: this.filteredRequestList.value,
    roomName: this.roomName.value,
    socket: this.socket.value,
    parameters: this.mediaSFUParameters,
  });

  waitingRoomModalOverrideProps = () => ({
    backgroundColor: this.roomModalSurfaceColor(),
    isWaitingModalVisible: this.isWaitingModalVisible.value,
    onWaitingRoomClose: this.onWaitingRoomClose,
    waitingRoomCounter: this.waitingRoomCounter.value,
    onWaitingRoomFilterChange: this.onWaitingRoomFilterChange,
    waitingRoomList: this.filteredWaitingRoomList.value,
    updateWaitingList: this.updateWaitingRoomList,
    roomName: this.roomName.value,
    socket: this.socket.value,
    parameters: {
      filteredWaitingRoomList: this.waitingRoomList.value,
      getUpdatedAllParams: this.getUpdatedAllParams,
    },
  });

  coHostModalOverrideProps = () => ({
    backgroundColor: this.roomModalSurfaceColor(),
    isCoHostModalVisible: this.isCoHostModalVisible.value,
    onCoHostClose: this.onCoHostClose,
    coHostResponsibility: this.coHostResponsibility.value,
    participants: this.participants.value,
    currentCohost: this.coHost.value,
    roomName: this.roomName.value,
    showAlert: this.showAlert,
    updateCoHostResponsibility: this.updateCoHostResponsibility,
    updateCoHost: this.updateCoHost,
    updateIsCoHostModalVisible: this.updateIsCoHostModalVisible,
    socket: this.socket.value,
    parameters: this.mediaSFUParameters,
  });

  mediaSettingsModalOverrideProps = () => ({
    backgroundColor: this.roomAccentSurfaceColor(),
    isMediaSettingsModalVisible: this.isMediaSettingsModalVisible.value,
    onMediaSettingsClose: this.onMediaSettingsClose,
    onOpenBackgroundSidebar: this.openSidebarBackground,
    parameters: this.mediaSFUParameters,
  });

  participantsModalOverrideProps = () => ({
    backgroundColor: this.roomModalSurfaceColor(),
    isParticipantsModalVisible: this.isParticipantsModalVisible.value,
    onParticipantsClose: this.onParticipantsClose,
    participantsCounter: this.participantsCounter.value,
    onParticipantsFilterChange: this.onParticipantsFilterChange,
    parameters: {
      updateParticipants: this.updateParticipants,
      filteredParticipants: this.filteredParticipants.value,
      updateIsParticipantsModalVisible: this.updateIsParticipantsModalVisible,
      updateDirectMessageDetails: this.updateDirectMessageDetails,
      updateStartDirectMessage: this.updateStartDirectMessage,
      updateIsMessagesModalVisible: this.updateIsMessagesModalVisible,
      showAlert: this.showAlert,
      participants: this.filteredParticipants.value,
      roomName: this.roomName.value,
      islevel: this.islevel.value,
      member: this.member.value,
      coHostResponsibility: this.coHostResponsibility.value,
      coHost: this.coHost.value,
      eventType: this.eventType.value,
      startDirectMessage: this.startDirectMessage.value,
      directMessageDetails: this.directMessageDetails.value,
      socket: this.socket.value,
      getUpdatedAllParams: this.getUpdatedAllParams,
    },
  });

  displaySettingsModalOverrideProps = () => ({
    backgroundColor: this.roomModalSurfaceColor(),
    isDisplaySettingsModalVisible: this.isDisplaySettingsModalVisible.value,
    onDisplaySettingsClose: this.onDisplaySettingsClose,
    parameters: this.mediaSFUParameters,
  });

  recordingModalOverrideProps = () => ({
    backgroundColor: this.roomModalSurfaceColor(),
    isRecordingModalVisible: this.isRecordingModalVisible.value,
    onClose: this.onRecordingClose,
    startRecording: this.startRecording.startRecording,
    confirmRecording: this.confirmRecording.confirmRecording,
    parameters: this.mediaSFUParameters,
  });

  messagesModalOverrideProps = () => ({
    backgroundColor:
      this.modernMenuDarkMode.value
        ? 'rgba(15, 27, 49, 0.96)'
        : this.eventType.value === 'webinar' || this.eventType.value === 'conference'
          ? '#f5f5f5'
          : 'rgba(255, 255, 255, 0.25)',
    isMessagesModalVisible: this.isMessagesModalVisible.value,
    onMessagesClose: this.onMessagesClose,
    messages: this.messages.value,
    eventType: this.eventType.value,
    member: this.member.value,
    islevel: this.islevel.value,
    coHostResponsibility: this.coHostResponsibility.value,
    coHost: this.coHost.value,
    startDirectMessage: this.startDirectMessage.value,
    directMessageDetails: this.directMessageDetails.value,
    updateStartDirectMessage: this.updateStartDirectMessage,
    updateDirectMessageDetails: this.updateDirectMessageDetails,
    showAlert: this.showAlert,
    roomName: this.roomName.value,
    socket: this.socket.value,
    chatSetting: this.chatSetting.value,
    parameters: this.mediaSFUParameters,
  });

  sidebarMessagesModalOverrideProps = () => ({
    ...this.messagesModalOverrideProps(),
    backgroundColor: 'transparent',
    isMessagesModalVisible: true,
    onMessagesClose: this.closeSidebar,
    renderMode: 'inline' as const,
    showHeader: false,
    contentStyle: this.sidebarEmbeddedModalContentStyle,
  });

  sidebarParticipantsModalOverrideProps = () => ({
    ...this.participantsModalOverrideProps(),
    backgroundColor: 'transparent',
    isParticipantsModalVisible: true,
    onParticipantsClose: this.closeSidebar,
    participantsCounter: this.filteredParticipants.value.length,
    renderMode: 'inline' as const,
    showHeader: false,
    contentStyle: this.sidebarEmbeddedModalContentStyle,
  });

  sidebarRecordingModalOverrideProps = () => ({
    ...this.recordingModalOverrideProps(),
    backgroundColor: 'transparent',
    isRecordingModalVisible: true,
    onClose: this.onRecordingClose,
    renderMode: 'inline' as const,
    showHeader: false,
    contentStyle: this.sidebarEmbeddedModalContentStyle,
  });

  sidebarEventSettingsModalOverrideProps = () => ({
    ...this.eventSettingsModalOverrideProps(),
    backgroundColor: 'transparent',
    isEventSettingsModalVisible: true,
    onEventSettingsClose: this.onEventSettingsClose,
    renderMode: 'inline' as const,
    showHeader: false,
    contentStyle: this.sidebarEmbeddedModalContentStyle,
  });

  sidebarTranslationSettingsModalOverrideProps = () => ({
    ...this.translationSettingsModalOverrideProps(),
    isVisible: true,
    onClose: this.onTranslationSettingsClose,
    renderMode: 'inline' as const,
    showHeader: false,
    contentStyle: this.sidebarEmbeddedModalContentStyle,
  });

  sidebarRequestsModalOverrideProps = () => ({
    ...this.requestsModalOverrideProps(),
    backgroundColor: 'transparent',
    isRequestsModalVisible: true,
    onRequestClose: this.onRequestClose,
    renderMode: 'inline' as const,
    showHeader: false,
    contentStyle: this.sidebarEmbeddedModalContentStyle,
  });

  sidebarWaitingRoomModalOverrideProps = () => ({
    ...this.waitingRoomModalOverrideProps(),
    backgroundColor: 'transparent',
    isWaitingModalVisible: true,
    onWaitingRoomClose: this.onWaitingRoomClose,
    renderMode: 'inline' as const,
    showHeader: false,
    contentStyle: this.sidebarEmbeddedModalContentStyle,
  });

  sidebarCoHostModalOverrideProps = () => ({
    ...this.coHostModalOverrideProps(),
    backgroundColor: 'transparent',
    isCoHostModalVisible: true,
    onCoHostClose: this.onCoHostClose,
    renderMode: 'inline' as const,
    showHeader: false,
    contentStyle: this.sidebarEmbeddedModalContentStyle,
  });

  sidebarMediaSettingsModalOverrideProps = () => ({
    ...this.mediaSettingsModalOverrideProps(),
    backgroundColor: 'transparent',
    isMediaSettingsModalVisible: true,
    onMediaSettingsClose: this.onMediaSettingsClose,
    onOpenBackgroundSidebar: this.openSidebarBackground,
    renderMode: 'inline' as const,
    showHeader: false,
    contentStyle: this.sidebarEmbeddedModalContentStyle,
  });

  sidebarBackgroundModalOverrideProps = () => ({
    ...this.backgroundModalOverrideProps(),
    backgroundColor: 'transparent',
    isVisible: true,
    isDarkMode: this.modernMenuDarkMode.value,
    onClose: this.onBackgroundClose,
    renderMode: 'inline' as const,
    showHeader: false,
    contentStyle: this.sidebarEmbeddedModalContentStyle,
  });

  sidebarDisplaySettingsModalOverrideProps = () => ({
    ...this.displaySettingsModalOverrideProps(),
    backgroundColor: 'transparent',
    isDisplaySettingsModalVisible: true,
    onDisplaySettingsClose: this.onDisplaySettingsClose,
    renderMode: 'inline' as const,
    showHeader: false,
    contentStyle: this.sidebarEmbeddedModalContentStyle,
  });

  sidebarPollModalOverrideProps = () => ({
    ...this.pollModalOverrideProps(),
    backgroundColor: 'transparent',
    isPollModalVisible: true,
    onClose: this.onPollClose,
    renderMode: 'inline' as const,
    showHeader: false,
    contentStyle: this.sidebarEmbeddedModalContentStyle,
  });

  sidebarBreakoutRoomsModalOverrideProps = () => ({
    ...this.breakoutRoomsModalOverrideProps(),
    backgroundColor: 'transparent',
    isVisible: true,
    isDarkMode: this.modernMenuDarkMode.value,
    onBreakoutRoomsClose: this.onBreakoutRoomsClose,
    renderMode: 'inline' as const,
    showHeader: false,
    contentStyle: this.sidebarEmbeddedModalContentStyle,
  });

  sidebarConfigureWhiteboardModalOverrideProps = () => ({
    ...this.configureWhiteboardModalOverrideProps(),
    backgroundColor: 'transparent',
    isVisible: true,
    isDarkMode: this.modernMenuDarkMode.value,
    onConfigureWhiteboardClose: this.onConfigureWhiteboardClose,
    renderMode: 'inline' as const,
    showHeader: false,
    contentStyle: this.sidebarEmbeddedModalContentStyle,
  });

  confirmExitModalOverrideProps = () => ({
    backgroundColor: this.roomAccentSurfaceColor(),
    isConfirmExitModalVisible: this.isConfirmExitModalVisible.value,
    onConfirmExitClose: this.onConfirmExitClose,
    position: 'center',
    member: this.member.value,
    roomName: this.roomName.value,
    socket: this.socket.value,
    islevel: this.islevel.value,
    parameters: this.mediaSFUParameters,
  });

  confirmHereModalOverrideProps = () => ({
    backgroundColor: this.roomModalSurfaceColor(),
    isDarkMode: this.modernMenuDarkMode.value,
    isConfirmHereModalVisible: this.isConfirmHereModalVisible.value,
    onConfirmHereClose: this.onConfirmHereClose,
    onSuppressConfirmHere: this.onSuppressConfirmHere,
    member: this.member.value,
    roomName: this.roomName.value,
    socket: this.socket.value,
    parameters: this.mediaSFUParameters,
  });

  shareEventModalOverrideProps = () => ({
    isShareEventModalVisible: this.isShareEventModalVisible.value,
    isDarkMode: this.modernMenuDarkMode.value,
    onShareEventClose: this.onShareEventClose,
    roomName: this.roomName.value,
    islevel: this.islevel.value,
    adminPasscode: this.adminPasscode.value,
    eventType: this.eventType.value,
    localLink: this.localLink,
    parameters: this.mediaSFUParameters,
  });

  pollModalOverrideProps = () => ({
    isPollModalVisible: this.isPollModalVisible.value,
    onClose: this.onPollClose,
    member: this.member.value,
    islevel: this.islevel.value,
    polls: this.polls.value,
    poll: this.poll.value,
    socket: this.socket.value,
    roomName: this.roomName.value,
    showAlert: this.showAlert,
    updateIsPollModalVisible: this.updateIsPollModalVisible,
    handleCreatePoll: this.handleCreatePoll.handleCreatePoll,
    handleEndPoll: this.handleEndPoll.handleEndPoll,
    handleVotePoll: this.handleVotePoll.handleVotePoll,
    parameters: this.mediaSFUParameters,
  });

  backgroundModalOverrideProps = () => ({
    backgroundColor: this.roomModalSurfaceColor(),
    isVisible: this.isBackgroundModalVisible.value,
    isDarkMode: this.modernMenuDarkMode.value,
    onClose: this.onBackgroundClose,
    parameters: this.mediaSFUParameters,
  });

  breakoutRoomsModalOverrideProps = () => ({
    backgroundColor: this.roomModalSurfaceColor(),
    isVisible: this.isBreakoutRoomsModalVisible.value,
    isDarkMode: this.modernMenuDarkMode.value,
    onBreakoutRoomsClose: this.onBreakoutRoomsClose,
    parameters: this.mediaSFUParameters,
  });

  configureWhiteboardModalOverrideProps = () => ({
    backgroundColor: this.roomModalSurfaceColor(),
    isVisible: this.isConfigureWhiteboardModalVisible.value,
    isDarkMode: this.modernMenuDarkMode.value,
    onConfigureWhiteboardClose: this.onConfigureWhiteboardClose,
    parameters: this.mediaSFUParameters,
  });

  screenboardModalOverrideProps = () => ({
    backgroundColor: this.roomModalSurfaceColor(),
    isVisible: this.isScreenboardModalVisible.value,
    onClose: this.onScreenboardClose,
    parameters: this.mediaSFUParameters,
  });

  alertOverrideProps = () => ({
    visible: this.alertVisible.value,
    message: this.alertMessage.value,
    type: this.alertType.value,
    position: this.alertPosition.value,
    duration: this.alertDuration.value,
    onHide: this.onAlertHide,
    isDarkMode: this.modernMenuDarkMode.value,
    parameters: this.mediaSFUParameters,
  });

  loadingModalOverrideProps = () => ({
    isVisible: this.isLoadingModalVisible.value,
    isDarkMode: this.modernMenuDarkMode.value,
    parameters: this.mediaSFUParameters,
  });

  private mainHeightWidthSubscription: Subscription | undefined;
  private validatedSubscription: Subscription | undefined;
  private islevelSubscription: Subscription | undefined;
  private coHostSubscription: Subscription | undefined;
  private buttonSubscriptions: Subscription[] = [];
  private ScreenboardSubscription: Subscription | undefined;
  private recordingSubscription: Subscription | undefined;

  constructor(
    private cdr: ChangeDetectorRef,
    private injector: Injector,
    public updateMiniCardsGrid: UpdateMiniCardsGrid,
    public mixStreams: MixStreams,
    public dispStreams: DispStreams,
    public stopShareScreen: StopShareScreen,
    public checkScreenShare: CheckScreenShare,
    public startShareScreen: StartShareScreen,
    public requestScreenShare: RequestScreenShare,
    public reorderStreams: ReorderStreams,
    public prepopulateUserMedia: PrepopulateUserMedia,
    public getVideos: GetVideos,
    public rePort: RePort,
    public trigger: Trigger,
    public consumerResume: ConsumerResume,
    public connectSendTransport: ConnectSendTransport,
    public connectSendTransportAudio: ConnectSendTransportAudio,
    public connectSendTransportVideo: ConnectSendTransportVideo,
    public connectSendTransportScreen: ConnectSendTransportScreen,
    public processConsumerTransports: ProcessConsumerTransports,
    public resumePauseStreams: ResumePauseStreams,
    public readjust: Readjust,
    public checkGrid: CheckGrid,
    public getEstimate: GetEstimate,
    public calculateRowsAndColumns: CalculateRowsAndColumns,
    public addVideosGrid: AddVideosGrid,
    public onScreenChanges: OnScreenChanges,
    public changeVids: ChangeVids,
    public compareActiveNames: CompareActiveNames,
    public compareScreenStates: CompareScreenStates,
    public createSendTransport: CreateSendTransport,
    public resumeSendTransportAudio: ResumeSendTransportAudio,
    public receiveAllPipedTransports: ReceiveAllPipedTransports,
    public disconnectSendTransportVideo: DisconnectSendTransportVideo,
    public disconnectSendTransportAudio: DisconnectSendTransportAudio,
    public disconnectSendTransportScreen: DisconnectSendTransportScreen,
    public getPipedProducersAlt: GetPipedProducersAlt,
    public signalNewConsumerTransport: SignalNewConsumerTransport,
    public connectRecvTransport: ConnectRecvTransport,
    public reUpdateInter: ReUpdateInter,
    public updateParticipantAudioDecibels: UpdateParticipantAudioDecibels,
    public closeAndResize: CloseAndResize,
    public autoAdjust: AutoAdjust,
    public switchUserVideoAlt: SwitchUserVideoAlt,
    public switchUserVideo: SwitchUserVideo,
    public switchUserAudio: SwitchUserAudio,
    public getDomains: GetDomains,
    public formatNumber: FormatNumber,
    public connectIps: ConnectIps,
    public connectLocalIps: ConnectLocalIps,
    public createDeviceClient: CreateDeviceClient,
    public handleCreatePoll: HandleCreatePoll,
    public handleEndPoll: HandleEndPoll,
    public handleVotePoll: HandleVotePoll,
    public captureCanvasStream: CaptureCanvasStream,
    public resumePauseAudioStreams: ResumePauseAudioStreams,
    public processConsumerTransportsAudio: ProcessConsumerTransportsAudio,

    public launchMenuModal: LaunchMenuModal,
    public launchRecording: LaunchRecording,
    public startRecording: StartRecording,
    public confirmRecording: ConfirmRecording,
    public launchWaiting: LaunchWaiting,
    public launchCoHost: launchCoHost,
    public launchMediaSettings: LaunchMediaSettings,
    public launchDisplaySettings: LaunchDisplaySettings,
    public launchSettings: LaunchSettings,
    public launchRequests: LaunchRequests,
    public launchParticipants: LaunchParticipants,
    public launchMessages: LaunchMessages,
    public launchConfirmExit: LaunchConfirmExit,
    public sendMessage: SendMessage,
    public muteParticipants: MuteParticipants,
    public messageParticipants: MessageParticipants,
    public removeParticipants: RemoveParticipants,
    public launchPoll: LaunchPoll,
    public launchBreakoutRooms: LaunchBreakoutRooms,
    public launchConfigureWhiteboard: LaunchConfigureWhiteboard,
    public startMeetingProgressTimer: StartMeetingProgressTimer,
    public updateRecording: UpdateRecording,
    public stopRecording: StopRecording,
    public userWaiting: UserWaiting,
    public personJoined: PersonJoined,
    public allWaitingRoomMembers: AllWaitingRoomMembers,
    public roomRecordParams: RoomRecordParams,
    public banParticipant: BanParticipant,
    public updatedCoHost: UpdatedCoHost,
    public participantRequested: ParticipantRequested,
    public screenProducerId: ScreenProducerId,
    public updateMediaSettings: UpdateMediaSettings,
    public producerMediaPaused: ProducerMediaPaused,
    public producerMediaResumed: ProducerMediaResumed,
    public producerMediaClosed: ProducerMediaClosed,
    public controlMediaHost: ControlMediaHost,
    public meetingEnded: MeetingEnded,
    public disconnectUserSelf: DisconnectUserSelf,
    public receiveMessage: ReceiveMessage,
    public meetingTimeRemaining: MeetingTimeRemaining,
    public meetingStillThere: MeetingStillThere,
    public startRecords: StartRecords,
    public reInitiateRecording: ReInitiateRecording,
    public recordingNotice: RecordingNotice,
    public timeLeftRecording: TimeLeftRecording,
    public stoppedRecording: StoppedRecording,
    public hostRequestResponse: HostRequestResponse,
    public allMembers: AllMembers,
    public allMembersRest: AllMembersRest,
    public disconnect: Disconnect,
    public pollUpdated: PollUpdated,
    public breakoutRoomUpdated: BreakoutRoomUpdated,
    public socketManager: SocketManager,
    public joinRoomClient: JoinRoomClient,
    public joinLocalRoom: JoinLocalRoom,
    public updateRoomParametersClient: UpdateRoomParametersClient,
    public clickVideo: ClickVideo,
    public clickAudio: ClickAudio,
    public clickScreenShare: ClickScreenShare,
    public switchVideoAlt: SwitchVideoAlt,
    public streamSuccessVideo: StreamSuccessVideo,
    public streamSuccessAudio: StreamSuccessAudio,
    public streamSuccessScreen: StreamSuccessScreen,
    public streamSuccessAudioSwitch: StreamSuccessAudioSwitch,
    public checkPermission: CheckPermission,
    public updateConsumingDomains: UpdateConsumingDomains,
    public receiveRoomMessages: ReceiveRoomMessages,
    private uiOverrideResolver: UIOverrideResolverService,
    public liveSubtitleService: LiveSubtitleService,
    public translationConsumerSwitch: TranslationConsumerSwitch,
    public panelistsUpdated?: PanelistsUpdated,
    public panelistFocusChanged?: PanelistFocusChanged,
    public receiveControlMedia?: ReceiveControlMedia,
    public addedAsPanelist?: AddedAsPanelist,
    public removedFromPanelists?: RemovedFromPanelists,
    public permissionUpdated?: PermissionUpdated,
    public permissionConfigUpdated?: PermissionConfigUpdated,
    public translationReceiveMethods?: TranslationReceiveMethods,
  ) {
    this.liveSubtitleService.setShowSubtitlesOnCards(true);
  }

  createInjector(inputs: any) {
    if (!inputs || typeof inputs !== 'object') {
      return this.injector;
    }

    const inj = Injector.create({
      providers: Object.keys(inputs).map((key) => ({ provide: key, useValue: inputs[key] })),
      parent: this.injector,
    });

    return inj;
  }

  /**
   * Gets a list of media devices filtered by the specified kind.
   * @param kind - The kind of media device to filter by ('videoinput' or 'audioinput')
   * @returns A promise that resolves to an array of MediaDeviceInfo objects
   */
  getMediaDevicesList = async (kind: 'videoinput' | 'audioinput'): Promise<MediaDeviceInfo[]> => {
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      return devices.filter((device) => device.kind === kind);
    } catch (error) {
      console.error('Error enumerating devices:', error);
      return [];
    }
  };

  /**
   * Gets the media stream for a participant by their ID or name.
   * @param options - Object containing id, name, and kind parameters
   * @returns A promise that resolves to the participant's MediaStream or null if not found
   */
  getParticipantMedia = async (options: {
    id?: string;
    name?: string;
    kind?: 'video' | 'audio';
  }): Promise<MediaStream | null> => {
    // Resolve a participant's media stream by participant id, participant name,
    // or a producer id.
    try {
      const id = options.id || '';
      const name = options.name || '';
      const kind = options.kind || 'video';

      const participantsRef = this.participants.value || [];
      const streams = (
        kind === 'video' ? this.allVideoStreams.value : this.allAudioStreams.value
      ) as any[] | undefined;
      if (!streams || streams.length === 0) return null;

      let participant = id
        ? participantsRef.find((part: any) => part.id === id)
        : undefined;
      if (!participant && name) {
        participant = participantsRef.find((part: any) => part.name === name);
      }

      // allVideoStreams / allAudioStreams are keyed by producerId only. Matching
      // a stream's own `name` (the previous behaviour) fails because those
      // entries do not reliably carry one, and a participant's `id` is its
      // membership id — the producer reference is videoID / audioID.
      const producerId = participant
        ? kind === 'video'
          ? participant.videoID
          : participant.audioID
        : '';
      if (producerId) {
        const match = streams.find((stream: any) => stream.producerId === producerId);
        if (match && match.stream) return match.stream;
      }

      // A caller that already holds a producer id may pass it directly as `id`.
      if (id) {
        const direct = streams.find((stream: any) => stream.producerId === id);
        if (direct && direct.stream) return direct.stream;
      }

      return null;
    } catch {
      return null;
    }
  };

  // Initial values
  /** Publish after change detection, coalesced to the latest bag. */
  private pendingSourceParameters: any = null;
  private sourcePublishQueued = false;
  private sourcePublishActive = true;
  private publishSourceParameters = (bag: any): void => {
    if (!this.updateSourceParameters) return;
    this.pendingSourceParameters = bag;
    if (this.sourcePublishQueued) return;
    this.sourcePublishQueued = true;
    Promise.resolve().then(() => {
      this.sourcePublishQueued = false;
      const next = this.pendingSourceParameters;
      this.pendingSourceParameters = null;
      if (!this.sourcePublishActive || !next || !this.updateSourceParameters) return;
      try {
        this.updateSourceParameters(next);
      } catch {
        // A consumer observer must never break the room.
      }
    });
  };
  getCurrentParams = (): any => {
    // Same value as getUpdatedAllParams(), without the republish side effect.
    // Safe to call from a template, an event handler, or a polling loop.
    return {
      ...this.getAllParams(),
      ...this.mediaSFUFunctions(),
    };
  };
  mediaSFUFunctions = (): any => {
    return {
      updateMiniCardsGrid:
        this.updateMiniCardsGrid?.updateMiniCardsGrid ||
        (() => {
          console.log('none');
        }),
      mixStreams:
        this.mixStreams?.mixStreams ||
        (() => {
          console.log('none');
        }),
      dispStreams:
        this.dispStreams?.dispStreams ||
        (() => {
          console.log('none');
        }),
      stopShareScreen:
        this.stopShareScreen?.stopShareScreen ||
        (() => {
          console.log('none');
        }),
      checkScreenShare:
        this.checkScreenShare?.checkScreenShare ||
        (() => {
          console.log('none');
        }),
      screenAudioPrompt:
        this.screenAudioPrompt ||
        (() => this.screenAudioPromptService.ask({ isDarkMode: this.modernMenuDarkMode.value || undefined })),
      startShareScreen:
        this.startShareScreen?.startShareScreen ||
        (() => {
          console.log('none');
        }),
      requestScreenShare:
        this.requestScreenShare?.requestScreenShare ||
        (() => {
          console.log('none');
        }),
      reorderStreams:
        this.reorderStreams?.reorderStreams ||
        (() => {
          console.log('none');
        }),
      prepopulateUserMedia:
        this.prepopulateUserMedia?.prepopulateUserMedia ||
        (() => {
          console.log('none');
        }),
      getVideos:
        this.getVideos?.getVideos ||
        (() => {
          console.log('none');
        }),
      rePort:
        this.rePort?.rePort ||
        (() => {
          console.log('none');
        }),
      trigger:
        this.trigger?.trigger ||
        (() => {
          console.log('none');
        }),
      consumerResume:
        this.consumerResume?.consumerResume ||
        (() => {
          console.log('none');
        }),
      connectSendTransport:
        this.connectSendTransport?.connectSendTransport ||
        (() => {
          console.log('none');
        }),
      connectSendTransportAudio:
        this.connectSendTransportAudio?.connectSendTransportAudio ||
        (() => {
          console.log('none');
        }),
      connectSendTransportVideo:
        this.connectSendTransportVideo?.connectSendTransportVideo ||
        (() => {
          console.log('none');
        }),
      connectSendTransportScreen:
        this.connectSendTransportScreen?.connectSendTransportScreen ||
        (() => {
          console.log('none');
        }),
      processConsumerTransports:
        this.processConsumerTransports?.processConsumerTransports ||
        (() => {
          console.log('none');
        }),
      resumePauseStreams:
        this.resumePauseStreams?.resumePauseStreams ||
        (() => {
          console.log('none');
        }),
      readjust:
        this.readjust?.readjust ||
        (() => {
          console.log('none');
        }),
      checkGrid:
        this.checkGrid?.checkGrid ||
        (() => {
          console.log('none');
        }),
      getEstimate:
        this.getEstimate?.getEstimate ||
        (() => {
          console.log('none');
        }),
      calculateRowsAndColumns:
        this.calculateRowsAndColumns?.calculateRowsAndColumns ||
        (() => {
          console.log('none');
        }),
      addVideosGrid:
        this.addVideosGrid?.addVideosGrid ||
        (() => {
          console.log('none');
        }),
      onScreenChanges:
        this.onScreenChanges?.onScreenChanges ||
        (() => {
          console.log('none');
        }),
      sleep:
        sleep ||
        (() => {
          console.log('none');
        }),
      changeVids:
        this.changeVids?.changeVids ||
        (() => {
          console.log('none');
        }),
      compareActiveNames:
        this.compareActiveNames?.compareActiveNames ||
        (() => {
          console.log('none');
        }),
      compareScreenStates:
        this.compareScreenStates?.compareScreenStates ||
        (() => {
          console.log('none');
        }),
      createSendTransport:
        this.createSendTransport?.createSendTransport ||
        (() => {
          console.log('none');
        }),
      resumeSendTransportAudio:
        this.resumeSendTransportAudio?.resumeSendTransportAudio ||
        (() => {
          console.log('none');
        }),
      receiveAllPipedTransports:
        this.receiveAllPipedTransports?.receiveAllPipedTransports ||
        (() => {
          console.log('none');
        }),
      disconnectSendTransportVideo:
        this.disconnectSendTransportVideo?.disconnectSendTransportVideo ||
        (() => {
          console.log('none');
        }),
      disconnectSendTransportAudio:
        this.disconnectSendTransportAudio?.disconnectSendTransportAudio ||
        (() => {
          console.log('none');
        }),
      disconnectSendTransportScreen:
        this.disconnectSendTransportScreen?.disconnectSendTransportScreen ||
        (() => {
          console.log('none');
        }),
      getPipedProducersAlt:
        this.getPipedProducersAlt?.getPipedProducersAlt ||
        (() => {
          console.log('none');
        }),
      startConsumingTranslation: this.startConsumingTranslation,
      signalNewConsumerTransport:
        this.signalNewConsumerTransport?.signalNewConsumerTransport ||
        (() => {
          console.log('none');
        }),
      connectRecvTransport:
        this.connectRecvTransport?.connectRecvTransport ||
        (() => {
          console.log('none');
        }),
      reUpdateInter:
        this.reUpdateInter?.reUpdateInter ||
        (() => {
          console.log('none');
        }),
      updateParticipantAudioDecibels:
        this.updateParticipantAudioDecibels?.updateParticipantAudioDecibels ||
        (() => {
          console.log('none');
        }),
      closeAndResize:
        this.closeAndResize?.closeAndResize ||
        (() => {
          console.log('none');
        }),
      autoAdjust:
        this.autoAdjust?.autoAdjust ||
        (() => {
          console.log('none');
        }),
      switchUserVideoAlt:
        this.switchUserVideoAlt?.switchUserVideoAlt ||
        (() => {
          console.log('none');
        }),
      switchUserVideo:
        this.switchUserVideo?.switchUserVideo ||
        (() => {
          console.log('none');
        }),
      switchUserAudio:
        this.switchUserAudio?.switchUserAudio ||
        (() => {
          console.log('none');
        }),
      getDomains:
        this.getDomains?.getDomains ||
        (() => {
          console.log('none');
        }),
      formatNumber:
        this.formatNumber?.formatNumber ||
        (() => {
          console.log('none');
        }),
      connectIps:
        this.connectIps?.connectIps ||
        (() => {
          console.log('none');
        }),
      connectLocalIps:
        this.connectLocalIps?.connectLocalIps ||
        (() => {
          console.log('none');
        }),
      createDeviceClient:
        this.createDeviceClient?.createDeviceClient ||
        (() => {
          console.log('none');
        }),
      handleCreatePoll:
        this.handleCreatePoll?.handleCreatePoll ||
        (() => {
          console.log('none');
        }),
      handleEndPoll:
        this.handleEndPoll?.handleEndPoll ||
        (() => {
          console.log('none');
        }),
      handleVotePoll:
        this.handleVotePoll?.handleVotePoll ||
        (() => {
          console.log('none');
        }),
      captureCanvasStream:
        this.captureCanvasStream?.captureCanvasStream ||
        (() => {
          console.log('none');
        }),
      resumePauseAudioStreams:
        this.resumePauseAudioStreams?.resumePauseAudioStreams ||
        (() => {
          console.log('none');
        }),
      processConsumerTransportsAudio:
        this.processConsumerTransportsAudio?.processConsumerTransportsAudio ||
        (() => {
          console.log('none');
        }),
      checkPermission:
        this.checkPermission?.checkPermission ||
        (() => {
          console.log('none');
        }),
      streamSuccessVideo:
        this.streamSuccessVideo?.streamSuccessVideo ||
        (() => {
          console.log('none');
        }),
      streamSuccessAudio:
        this.streamSuccessAudio?.streamSuccessAudio ||
        (() => {
          console.log('none');
        }),
      streamSuccessScreen:
        this.streamSuccessScreen?.streamSuccessScreen ||
        (() => {
          console.log('none');
        }),
      streamSuccessAudioSwitch:
        this.streamSuccessAudioSwitch?.streamSuccessAudioSwitch ||
        (() => {
          console.log('none');
        }),
      clickVideo:
        this.clickVideo?.clickVideo ||
        (() => {
          console.log('none');
        }),
      clickAudio:
        this.clickAudio?.clickAudio ||
        (() => {
          console.log('none');
        }),
      clickScreenShare:
        this.clickScreenShare?.clickScreenShare ||
        (() => {
          console.log('none');
        }),
      switchVideoAlt:
        this.switchVideoAlt?.switchVideoAlt ||
        (() => {
          console.log('none');
        }),
      requestPermissionCamera:
        this.requestPermissionCamera ||
        (() => {
          console.log('none');
        }),
      requestPermissionAudio:
        this.requestPermissionAudio ||
        (() => {
          console.log('none');
        }),
      getMediaDevicesList: this.getMediaDevicesList,
      getParticipantMedia: this.getParticipantMedia,
      getCurrentParams: this.getCurrentParams,
    };
  };

  validated = new BehaviorSubject<boolean>(false);
  localUIMode = new BehaviorSubject<boolean>(false);
  socket = new BehaviorSubject<Socket>({} as Socket);
  localSocket? = new BehaviorSubject<Socket | undefined>(undefined);
  roomData = new BehaviorSubject<ResponseJoinRoom | null>(null);
  device = new BehaviorSubject<Device | null>(null);
  apiKey = new BehaviorSubject<string>('');
  apiUserName = new BehaviorSubject<string>('');
  apiToken = new BehaviorSubject<string>('');
  link = new BehaviorSubject<string>('');

  roomName = new BehaviorSubject<string>('');
  member = new BehaviorSubject<string>('');
  adminPasscode = new BehaviorSubject<string>('');
  islevel = new BehaviorSubject<string>('1');
  coHost = new BehaviorSubject<string>('No coHost');
  coHostResponsibility = new BehaviorSubject<CoHostResponsibility[]>([
    { name: 'participants', value: false, dedicated: false },
    { name: 'media', value: false, dedicated: false },
    { name: 'waiting', value: false, dedicated: false },
    { name: 'chat', value: false, dedicated: false },
  ]);
  youAreCoHost = new BehaviorSubject<boolean>(false);
  youAreHost = new BehaviorSubject<boolean>(false);
  confirmedToRecord = new BehaviorSubject<boolean>(false);
  meetingDisplayType = new BehaviorSubject<string>('media');
  meetingVideoOptimized = new BehaviorSubject<boolean>(false);
  eventType = new BehaviorSubject<EventType>('webinar');
  participants = new BehaviorSubject<Participant[]>([]);
  filteredParticipants = new BehaviorSubject<Participant[]>([]);
  participantsCounter = new BehaviorSubject<number>(0);
  participantsFilter = new BehaviorSubject<string>('');

  consume_sockets = new BehaviorSubject<ConsumeSocket[]>([]);
  rtpCapabilities = new BehaviorSubject<RtpCapabilities | null>(null);
  roomRecvIPs = new BehaviorSubject<string[]>([]);
  meetingRoomParams = new BehaviorSubject<MeetingRoomParams | null>(null);
  itemPageLimit = new BehaviorSubject<number>(4);
  audioOnlyRoom = new BehaviorSubject<boolean>(false);
  addForBasic = new BehaviorSubject<boolean>(false);
  screenPageLimit = new BehaviorSubject<number>(4);
  shareScreenStarted = new BehaviorSubject<boolean>(false);
  shared = new BehaviorSubject<boolean>(false);
  targetOrientation = new BehaviorSubject<string>('landscape');
  targetResolution = new BehaviorSubject<string>('sd');
  targetResolutionHost = new BehaviorSubject<string>('sd');
  vidCons = new BehaviorSubject<VidCons>({ width: 640, height: 360 });
  frameRate = new BehaviorSubject<number>(10);
  hParams = new BehaviorSubject<HParamsType>({} as HParamsType);
  vParams = new BehaviorSubject<VParamsType>({} as VParamsType);
  screenParams = new BehaviorSubject<ScreenParamsType>({} as ScreenParamsType);
  aParams = new BehaviorSubject<AParamsType>({} as AParamsType);

  recordingAudioPausesLimit = new BehaviorSubject<number>(0);
  recordingAudioPausesCount = new BehaviorSubject<number>(0);
  recordingAudioSupport = new BehaviorSubject<boolean>(false);
  recordingAudioPeopleLimit = new BehaviorSubject<number>(0);
  recordingAudioParticipantsTimeLimit = new BehaviorSubject<number>(0);
  recordingVideoPausesCount = new BehaviorSubject<number>(0);
  recordingVideoPausesLimit = new BehaviorSubject<number>(0);
  recordingVideoSupport = new BehaviorSubject<boolean>(false);
  recordingVideoPeopleLimit = new BehaviorSubject<number>(0);
  recordingVideoParticipantsTimeLimit = new BehaviorSubject<number>(0);
  recordingAllParticipantsSupport = new BehaviorSubject<boolean>(false);
  recordingVideoParticipantsSupport = new BehaviorSubject<boolean>(false);
  recordingAllParticipantsFullRoomSupport = new BehaviorSubject<boolean>(false);
  recordingVideoParticipantsFullRoomSupport = new BehaviorSubject<boolean>(false);
  recordingPreferredOrientation = new BehaviorSubject<string>('landscape');
  recordingSupportForOtherOrientation = new BehaviorSubject<boolean>(false);
  recordingMultiFormatsSupport = new BehaviorSubject<boolean>(false);

  // Screen-share audio
  screenAudioProducer = new BehaviorSubject<Producer | null>(null); // Audio shared with the screen share, or null
  supportsScreenAudio = new BehaviorSubject<boolean>(false); // The media server accepts screen-share audio
  screenAudioEnabled = new BehaviorSubject<boolean>(true); // Ask the browser for the screen's audio when sharing
  screenAudioMode = new BehaviorSubject<ScreenAudioMode>('ask'); // Offer "Screen + audio" before sharing
  private screenAudioPromptService = inject(ScreenAudioPromptService);

  userRecordingParams = new BehaviorSubject<UserRecordingParams>({
    mainSpecs: {
      mediaOptions: 'video', // 'audio', 'video'
      audioOptions: 'all', // 'all', 'onScreen', 'host'
      videoOptions: 'all', // 'all', 'mainScreen'
      videoType: 'fullDisplay', // 'all', 'bestDisplay', 'fullDisplay'
      videoOptimized: false, // true, false
      recordingDisplayType: 'media', // 'media', 'video', 'all'
      addHLS: false, // true, false
    },
    dispSpecs: {
      nameTags: true, // true, false
      backgroundColor: '#000000', // '#000000', '#ffffff'
      nameTagsColor: '#ffffff', // '#000000', '#ffffff'
      orientationVideo: 'portrait', // 'landscape', 'portrait', 'all'
    },
  });

  canRecord = new BehaviorSubject<boolean>(false);
  startReport = new BehaviorSubject<boolean>(false);
  endReport = new BehaviorSubject<boolean>(false);
  recordTimerInterval = new BehaviorSubject<number | null>(null);
  recordStartTime = new BehaviorSubject<number>(0);
  recordElapsedTime = new BehaviorSubject<number>(0);
  isTimerRunning = new BehaviorSubject<boolean>(false);
  canPauseResume = new BehaviorSubject<boolean>(false);
  recordChangeSeconds = new BehaviorSubject<number>(15000);
  pauseLimit = new BehaviorSubject<number>(0);
  pauseRecordCount = new BehaviorSubject<number>(0);
  canLaunchRecord = new BehaviorSubject<boolean>(true);
  stopLaunchRecord = new BehaviorSubject<boolean>(false);

  participantsAll = new BehaviorSubject<Participant[]>([]);

  firstAll = new BehaviorSubject<boolean>(false);
  updateMainWindow = new BehaviorSubject<boolean>(false);
  first_round = new BehaviorSubject<boolean>(false);
  landScaped = new BehaviorSubject<boolean>(false);
  lock_screen = new BehaviorSubject<boolean>(false);
  screenId = new BehaviorSubject<string>('');
  allVideoStreams = new BehaviorSubject<(Participant | Stream)[]>([]);
  newLimitedStreams = new BehaviorSubject<(Participant | Stream)[]>([]);
  newLimitedStreamsIDs = new BehaviorSubject<string[]>([]);
  activeSounds = new BehaviorSubject<string[]>([]);
  screenShareIDStream = new BehaviorSubject<string>('');
  screenShareNameStream = new BehaviorSubject<string>('');
  adminIDStream = new BehaviorSubject<string>('');
  adminNameStream = new BehaviorSubject<string>('');
  youYouStream = new BehaviorSubject<(Participant | Stream)[]>([]);
  youYouStreamIDs = new BehaviorSubject<string[]>([]);
  localStream = new BehaviorSubject<MediaStream | null>(null);
  recordStarted = new BehaviorSubject<boolean>(false);
  recordResumed = new BehaviorSubject<boolean>(false);
  recordPaused = new BehaviorSubject<boolean>(false);
  recordStopped = new BehaviorSubject<boolean>(false);
  adminRestrictSetting = new BehaviorSubject<boolean>(false);
  videoRequestState = new BehaviorSubject<string | null>(null);
  videoRequestTime = new BehaviorSubject<number>(0);
  videoAction = new BehaviorSubject<boolean>(false);
  localStreamVideo = new BehaviorSubject<MediaStream | null>(null);
  userDefaultVideoInputDevice = new BehaviorSubject<string>('');
  currentFacingMode = new BehaviorSubject<string>('user');
  prevFacingMode = new BehaviorSubject<string>('user');
  defVideoID = new BehaviorSubject<string>('');
  allowed = new BehaviorSubject<boolean>(false);
  dispActiveNames = new BehaviorSubject<string[]>([]);
  p_dispActiveNames = new BehaviorSubject<string[]>([]);
  activeNames = new BehaviorSubject<string[]>([]);
  prevActiveNames = new BehaviorSubject<string[]>([]);
  p_activeNames = new BehaviorSubject<string[]>([]);
  membersReceived = new BehaviorSubject<boolean>(false);
  deferScreenReceived = new BehaviorSubject<boolean>(false);
  hostFirstSwitch = new BehaviorSubject<boolean>(false);
  micAction = new BehaviorSubject<boolean>(false);
  screenAction = new BehaviorSubject<boolean>(false);
  chatAction = new BehaviorSubject<boolean>(false);
  audioRequestState = new BehaviorSubject<string | null>(null);
  screenRequestState = new BehaviorSubject<string | null>(null);
  chatRequestState = new BehaviorSubject<string | null>(null);
  audioRequestTime = new BehaviorSubject<number>(0);
  screenRequestTime = new BehaviorSubject<number>(0);
  chatRequestTime = new BehaviorSubject<number>(0);
  updateRequestIntervalSeconds = new BehaviorSubject<number>(240);
  oldSoundIds = new BehaviorSubject<string[]>([]);
  hostLabel = new BehaviorSubject<string>('Host');
  mainScreenFilled = new BehaviorSubject<boolean>(false);
  localStreamScreen = new BehaviorSubject<MediaStream | null>(null);
  screenAlreadyOn = new BehaviorSubject<boolean>(false);
  chatAlreadyOn = new BehaviorSubject<boolean>(false);
  redirectURL = new BehaviorSubject<string>('');
  oldAllStreams = new BehaviorSubject<(Participant | Stream)[]>([]);
  adminVidID = new BehaviorSubject<string>('');
  streamNames = new BehaviorSubject<Stream[]>([]);
  non_alVideoStreams = new BehaviorSubject<Participant[]>([]);
  sortAudioLoudness = new BehaviorSubject<boolean>(false);
  audioDecibels = new BehaviorSubject<AudioDecibels[]>([]);
  mixed_alVideoStreams = new BehaviorSubject<(Participant | Stream)[]>([]);
  non_alVideoStreams_muted = new BehaviorSubject<Participant[]>([]);
  paginatedStreams = new BehaviorSubject<(Participant | Stream)[][]>([]);
  localStreamAudio = new BehaviorSubject<MediaStream | null>(null);
  defAudioID = new BehaviorSubject<string>('');
  userDefaultAudioInputDevice = new BehaviorSubject<string>('');
  userDefaultAudioOutputDevice = new BehaviorSubject<string>('');
  prevAudioInputDevice = new BehaviorSubject<string>('');
  prevVideoInputDevice = new BehaviorSubject<string>('');
  audioPaused = new BehaviorSubject<boolean>(false);
  mainScreenPerson = new BehaviorSubject<string>('');
  adminOnMainScreen = new BehaviorSubject<boolean>(false);
  screenStates = new BehaviorSubject<ScreenState[]>([
    {
      mainScreenPerson: '',
      mainScreenProducerId: '',
      mainScreenFilled: false,
      adminOnMainScreen: false,
    },
  ]);
  prevScreenStates = new BehaviorSubject<ScreenState[]>([
    {
      mainScreenPerson: '',
      mainScreenProducerId: '',
      mainScreenFilled: false,
      adminOnMainScreen: false,
    },
  ]);
  updateDateState = new BehaviorSubject<number | null>(null);
  lastUpdate = new BehaviorSubject<number | null>(null);
  nForReadjustRecord = new BehaviorSubject<number>(0);
  fixedPageLimit = new BehaviorSubject<number>(4);
  removeAltGrid = new BehaviorSubject<boolean>(false);
  nForReadjust = new BehaviorSubject<number>(0);
  reorderInterval = new BehaviorSubject<number>(30000);
  fastReorderInterval = new BehaviorSubject<number>(10000);
  lastReorderTime = new BehaviorSubject<number>(0);
  audStreamNames = new BehaviorSubject<Stream[]>([]);
  currentUserPage = new BehaviorSubject<number>(0);
  mainHeightWidth = new BehaviorSubject<number>(
    this.eventType.value == 'webinar' ? 67 : this.eventType.value == 'broadcast' ? 100 : 0,
  );
  prevMainHeightWidth = new BehaviorSubject<number>(this.mainHeightWidth.value);
  prevDoPaginate = new BehaviorSubject<boolean>(false);
  doPaginate = new BehaviorSubject<boolean>(false);
  shareEnded = new BehaviorSubject<boolean>(false);
  lStreams = new BehaviorSubject<(Participant | Stream)[]>([]);
  chatRefStreams = new BehaviorSubject<(Participant | Stream)[]>([]);
  controlHeight = new BehaviorSubject<number>(
    this.eventType.value === 'webinar' || this.eventType.value === 'conference'
      ? this.initialControlHeight()
      : 0.06,
  );
  isWideScreen = new BehaviorSubject<boolean>(false);
  isMediumScreen = new BehaviorSubject<boolean>(false);
  isSmallScreen = new BehaviorSubject<boolean>(false);
  addGrid = new BehaviorSubject<boolean>(false);
  addAltGrid = new BehaviorSubject<boolean>(false);
  gridRows = new BehaviorSubject<number>(0);
  gridCols = new BehaviorSubject<number>(0);
  altGridRows = new BehaviorSubject<number>(0);
  altGridCols = new BehaviorSubject<number>(0);
  numberPages = new BehaviorSubject<number>(0);
  currentStreams = new BehaviorSubject<(Participant | Stream)[]>([]);
  showMiniView = new BehaviorSubject<boolean>(false);
  nStream = new BehaviorSubject<MediaStream | null>(null);
  defer_receive = new BehaviorSubject<boolean>(false);
  allAudioStreams = new BehaviorSubject<(Participant | Stream)[]>([]);
  remoteScreenStream = new BehaviorSubject<Stream[]>([]);
  screenProducer = new BehaviorSubject<Producer | null>(null);
  localScreenProducer = new BehaviorSubject<Producer | null>(null);
  gotAllVids = new BehaviorSubject<boolean>(false);
  paginationHeightWidth = new BehaviorSubject<number>(40);
  paginationDirection = new BehaviorSubject<'horizontal' | 'vertical'>('horizontal');
  gridSizes = new BehaviorSubject<GridSizes>({
    gridWidth: 0,
    gridHeight: 0,
    altGridWidth: 0,
    altGridHeight: 0,
  });
  screenForceFullDisplay = new BehaviorSubject<boolean>(false);
  mainGridStream = new BehaviorSubject<CustomMediaComponent[]>([]);
  otherGridStreams = new BehaviorSubject<CustomMediaComponent[][]>([]);
  audioOnlyStreams = new BehaviorSubject<CustomMediaComponent[]>([]);
  videoInputs = new BehaviorSubject<MediaDeviceInfo[]>([]);
  audioInputs = new BehaviorSubject<MediaDeviceInfo[]>([]);
  meetingProgressTime = new BehaviorSubject<string>('00:00:00');
  meetingElapsedTime = new BehaviorSubject<number>(0);
  ref_participants = new BehaviorSubject<Participant[]>([]);

  updateValidated = (value: boolean) => {
    this.validated.next(value);
  };

  updateSocket = (value: Socket) => {
    this.socket.next(value);
  };

  updateLocalSocket = (value: Socket | null) => {
    this.localSocket!.next(value!);
  };

  updateDevice = (value: Device | null) => {
    this.device.next(value);
  };

  updateRoomData = (value: ResponseJoinRoom | null) => {
    this.roomData.next(value);
  };

  updateApiKey = (value: string) => {
    this.apiKey.next(value);
  };

  updateApiUserName = (value: string) => {
    this.apiUserName.next(value);
  };

  updateApiToken = (value: string) => {
    this.apiToken.next(value);
  };

  updateLink = (value: string) => {
    this.link.next(value);
  };

  updateRoomName = (value: string) => {
    this.roomName.next(value);
  };

  updateMember = (value: string) => {
    if (value.length > 0 && value.includes("_")) {
      this.updateIslevel(value.split("_")[1]);
      value = value.split("_")[0];
    }
    this.member.next(value);
  };

  updateAdminPasscode = (value: string) => {
    this.adminPasscode.next(value);
  };

  updateIslevel = (value: string) => {
    this.islevel.next(value);
  };

  updateCoHost = (value: string) => {
    this.coHost.next(value);
  };

  updateCoHostResponsibility = (value: CoHostResponsibility[]) => {
    this.coHostResponsibility.next(value);
  };

  updateYouAreCoHost = (value: boolean) => {
    this.youAreCoHost.next(value);
  };

  updateYouAreHost = (value: boolean) => {
    this.youAreHost.next(value);
  };

  updateConfirmedToRecord = (value: boolean) => {
    this.confirmedToRecord.next(value);
  };

  updateMeetingDisplayType = (value: string) => {
    this.meetingDisplayType.next(value);
  };

  updateMeetingVideoOptimized = (value: boolean) => {
    this.meetingVideoOptimized.next(value);
  };

  updateEventType = (value: EventType) => {
    this.eventType.next(value);
    if (value != 'none') {
      try {
        setTimeout(() => {
          this.handleResize();
        }, 2000);
      } catch {
        /* handle error */
      }
    }
  };

  updateParticipants = (value: Participant[]) => {
    this.participants.next(value);
    this.participantsCounter.next(value.length);
    this.filteredParticipants.next(this.participants.value);
  };

  updateFilteredParticipants = (value: Participant[]) => {
    this.filteredParticipants.next(value);
  };

  updateParticipantsCounter = (value: number) => {
    this.participantsCounter.next(value);
  };

  updateParticipantsFilter = (value: string) => {
    this.participantsFilter.next(value);
  };

  updateConsume_sockets = (value: ConsumeSocket[]) => {
    this.consume_sockets.next(value);
  };

  updateRtpCapabilities = (value: RtpCapabilities | null) => {
    this.rtpCapabilities.next(value);
  };

  updateRoomRecvIPs = (value: string[]) => {
    this.roomRecvIPs.next(value);
  };

  updateMeetingRoomParams = (value: MeetingRoomParams | null) => {
    this.meetingRoomParams.next(value);
  };

  updateItemPageLimit = (value: number) => {
    this.itemPageLimit.next(value);
  };

  updateAudioOnlyRoom = (value: boolean) => {
    this.audioOnlyRoom.next(value);
  };

  updateAddForBasic = (value: boolean) => {
    this.addForBasic.next(value);
  };

  updateScreenPageLimit = (value: number) => {
    this.screenPageLimit.next(value);
  };

  updateShareScreenStarted = (value: boolean) => {
    this.shareScreenStarted.next(value);
  };

  updateShared = (value: boolean) => {
    this.shared.next(value);
    this.screenShareActive.next(value);
    if (value) {
      setTimeout(async () => {
        window.dispatchEvent(new Event('resize'));
      }, 2000);
    }
  };

  updateTargetOrientation = (value: string) => {
    this.targetOrientation.next(value);
  };

  updateTargetResolution = (value: string) => {
    this.targetResolution.next(value);
  };

  updateTargetResolutionHost = (value: string) => {
    this.targetResolutionHost.next(value);
  };

  updateVidCons = (value: VidCons) => {
    this.vidCons.next(value);
  };

  updateFrameRate = (value: number) => {
    this.frameRate.next(value);
  };

  updateHParams = (value: HParamsType) => {
    this.hParams.next(value);
  };

  updateVParams = (value: VParamsType) => {
    this.vParams.next(value);
  };

  updateScreenParams = (value: ScreenParamsType) => {
    this.screenParams.next(value);
  };

  updateAParams = (value: AParamsType) => {
    this.aParams.next(value);
  };

  updateRecordingAudioPausesLimit = (value: number) => {
    this.recordingAudioPausesLimit.next(value);
  };

  updateRecordingAudioPausesCount = (value: number) => {
    this.recordingAudioPausesCount.next(value);
  };

  updateRecordingAudioSupport = (value: boolean) => {
    this.recordingAudioSupport.next(value);
  };

  updateRecordingAudioPeopleLimit = (value: number) => {
    this.recordingAudioPeopleLimit.next(value);
  };

  updateRecordingAudioParticipantsTimeLimit = (value: number) => {
    this.recordingAudioParticipantsTimeLimit.next(value);
  };

  updateRecordingVideoPausesCount = (value: number) => {
    this.recordingVideoPausesCount.next(value);
  };

  updateRecordingVideoPausesLimit = (value: number) => {
    this.recordingVideoPausesLimit.next(value);
  };

  updateRecordingVideoSupport = (value: boolean) => {
    this.recordingVideoSupport.next(value);
  };

  updateRecordingVideoPeopleLimit = (value: number) => {
    this.recordingVideoPeopleLimit.next(value);
  };

  updateRecordingVideoParticipantsTimeLimit = (value: number) => {
    this.recordingVideoParticipantsTimeLimit.next(value);
  };

  updateRecordingAllParticipantsSupport = (value: boolean) => {
    this.recordingAllParticipantsSupport.next(value);
  };

  updateRecordingVideoParticipantsSupport = (value: boolean) => {
    this.recordingVideoParticipantsSupport.next(value);
  };

  updateRecordingAllParticipantsFullRoomSupport = (value: boolean) => {
    this.recordingAllParticipantsFullRoomSupport.next(value);
  };

  updateRecordingVideoParticipantsFullRoomSupport = (value: boolean) => {
    this.recordingVideoParticipantsFullRoomSupport.next(value);
  };

  updateRecordingPreferredOrientation = (value: string) => {
    this.recordingPreferredOrientation.next(value);
  };

  updateRecordingSupportForOtherOrientation = (value: boolean) => {
    this.recordingSupportForOtherOrientation.next(value);
  };

  updateRecordingMultiFormatsSupport = (value: boolean) => {
    this.recordingMultiFormatsSupport.next(value);
  };

  updateScreenAudioProducer = (value: Producer | null) => {
    this.screenAudioProducer.next(value);
  };

  updateSupportsScreenAudio = (value: boolean) => {
    this.supportsScreenAudio.next(value);
  };

  updateScreenAudioEnabled = (value: boolean) => {
    this.screenAudioEnabled.next(value);
  };

  updateScreenAudioMode = (value: ScreenAudioMode) => {
    this.screenAudioMode.next(value);
  };

  updateUserRecordingParams = (value: UserRecordingParams) => {
    this.userRecordingParams.next(value);
  };

  updateCanRecord = (value: boolean) => {
    this.canRecord.next(value);
  };

  updateStartReport = (value: boolean) => {
    this.startReport.next(value);
  };

  updateEndReport = (value: boolean) => {
    this.endReport.next(value);
  };

  updateRecordTimerInterval = (value: number | null) => {
    this.recordTimerInterval.next(value);
  };

  updateRecordStartTime = (value: number) => {
    this.recordStartTime.next(value);
  };

  updateRecordElapsedTime = (value: number) => {
    this.recordElapsedTime.next(value);
  };

  updateIsTimerRunning = (value: boolean) => {
    this.isTimerRunning.next(value);
  };

  updateCanPauseResume = (value: boolean) => {
    this.canPauseResume.next(value);
  };

  updateRecordChangeSeconds = (value: number) => {
    this.recordChangeSeconds.next(value);
  };

  updatePauseLimit = (value: number) => {
    this.pauseLimit.next(value);
  };

  updatePauseRecordCount = (value: number) => {
    this.pauseRecordCount.next(value);
  };

  updateCanLaunchRecord = (value: boolean) => {
    this.canLaunchRecord.next(value);
  };

  updateStopLaunchRecord = (value: boolean) => {
    this.stopLaunchRecord.next(value);
  };

  updateParticipantsAll = (value: Participant[]) => {
    this.participantsAll.next(value);
  };

  updateFirstAll = (value: boolean) => {
    this.firstAll.next(value);
  };

  updateUpdateMainWindow = (value: boolean) => {
    this.updateMainWindow.next(value);
  };

  updateFirst_round = (value: boolean) => {
    this.first_round.next(value);
  };

  updateLandScaped = (value: boolean) => {
    this.landScaped.next(value);
  };

  updateLock_screen = (value: boolean) => {
    this.lock_screen.next(value);
  };

  updateScreenId = (value: string) => {
    this.screenId.next(value);
  };

  /**
   * Coalesced media-change notifier. Several updaters fire in the same tick
   * during a single transition, so reasons are batched into one
   * microtask-deferred emit rather than delivered N times.
   */
  private pendingMediaReasons = new Set<string>();
  private mediaNotifyQueued = false;
  notifyMediaChanged = (reason: string) => {
    this.pendingMediaReasons.add(reason);
    if (this.mediaNotifyQueued) return;
    this.mediaNotifyQueued = true;
    Promise.resolve().then(() => {
      this.mediaNotifyQueued = false;
      const reasons = Array.from(this.pendingMediaReasons);
      this.pendingMediaReasons.clear();
      try {
        this.mediaChanged.emit({ reasons, parameters: this.getCurrentParams() });
      } catch {
        // A consumer's observer must never break the media path.
      }
    });
  };
  updateAllVideoStreams = (value: (Participant | Stream)[]) => {
    this.allVideoStreams.next(value);
    this.notifyMediaChanged('video-streams');
  };

  updateNewLimitedStreams = (value: (Participant | Stream)[]) => {
    this.newLimitedStreams.next(value);
  };

  updateNewLimitedStreamsIDs = (value: string[]) => {
    this.newLimitedStreamsIDs.next(value);
  };

  updateActiveSounds = (value: string[]) => {
    this.activeSounds.next(value);
  };

  updateScreenShareIDStream = (value: string) => {
    this.screenShareIDStream.next(value);
  };

  updateScreenShareNameStream = (value: string) => {
    this.screenShareNameStream.next(value);
  };

  updateAdminIDStream = (value: string) => {
    this.adminIDStream.next(value);
  };

  updateAdminNameStream = (value: string) => {
    this.adminNameStream.next(value);
  };

  updateYouYouStream = (value: (Participant | Stream)[]) => {
    this.youYouStream.next(value);
  };

  updateYouYouStreamIDs = (value: string[]) => {
    this.youYouStreamIDs.next(value);
  };

  updateLocalStream = (value: MediaStream | null) => {
    this.localStream.next(value);
  };

  updateRecordStarted = (value: boolean) => {
    this.recordStarted.next(value);
  };

  updateRecordResumed = (value: boolean) => {
    this.recordResumed.next(value);
  };

  updateRecordPaused = (value: boolean) => {
    this.recordPaused.next(value);
  };

  updateRecordStopped = (value: boolean) => {
    this.recordStopped.next(value);
  };

  updateAdminRestrictSetting = (value: boolean) => {
    this.adminRestrictSetting.next(value);
  };

  updateVideoRequestState = (value: string | null) => {
    this.videoRequestState.next(value);
  };

  updateVideoRequestTime = (value: number) => {
    this.videoRequestTime.next(value);
  };

  updateVideoAction = (value: boolean) => {
    this.videoAction.next(value);
  };

  updateLocalStreamVideo = (value: MediaStream | null) => {
    this.localStreamVideo.next(value);
    this.notifyMediaChanged('local-video');
  };

  updateUserDefaultVideoInputDevice = (value: string) => {
    this.userDefaultVideoInputDevice.next(value);
  };

  updateCurrentFacingMode = (value: string) => {
    this.currentFacingMode.next(value);
  };

  updatePrevFacingMode = (value: string) => {
    this.prevFacingMode.next(value);
  };

  updateDefVideoID = (value: string) => {
    this.defVideoID.next(value);
  };

  updateAllowed = (value: boolean) => {
    this.allowed.next(value);
  };

  updateDispActiveNames = (value: string[]) => {
    this.dispActiveNames.next(value);
  };

  updateP_dispActiveNames = (value: string[]) => {
    this.p_dispActiveNames.next(value);
  };

  updateActiveNames = (value: string[]) => {
    this.activeNames.next(value);
  };

  updatePrevActiveNames = (value: string[]) => {
    this.prevActiveNames.next(value);
  };

  updateP_activeNames = (value: string[]) => {
    this.p_activeNames.next(value);
  };

  updateMembersReceived = (value: boolean) => {
    this.membersReceived.next(value);
  };

  updateDeferScreenReceived = (value: boolean) => {
    this.deferScreenReceived.next(value);
  };

  updateHostFirstSwitch = (value: boolean) => {
    this.hostFirstSwitch.next(value);
  };

  updateMicAction = (value: boolean) => {
    this.micAction.next(value);
  };

  updateScreenAction = (value: boolean) => {
    this.screenAction.next(value);
  };

  updateChatAction = (value: boolean) => {
    this.chatAction.next(value);
  };

  updateAudioRequestState = (value: string | null) => {
    this.audioRequestState.next(value);
  };

  updateScreenRequestState = (value: string | null) => {
    this.screenRequestState.next(value);
  };

  updateChatRequestState = (value: string | null) => {
    this.chatRequestState.next(value);
  };

  updateAudioRequestTime = (value: number) => {
    this.audioRequestTime.next(value);
  };

  updateScreenRequestTime = (value: number) => {
    this.screenRequestTime.next(value);
  };

  updateChatRequestTime = (value: number) => {
    this.chatRequestTime.next(value);
  };

  updateOldSoundIds = (value: string[]) => {
    this.oldSoundIds.next(value);
  };

  updateHostLabel = (value: string) => {
    this.hostLabel.next(value);
  };

  updateMainScreenFilled = (value: boolean) => {
    this.mainScreenFilled.next(value);
  };

  updateLocalStreamScreen = (value: MediaStream | null) => {
    this.localStreamScreen.next(value);
    this.notifyMediaChanged('screen-share');
  };

  updateScreenAlreadyOn = (value: boolean) => {
    this.screenAlreadyOn.next(value);
  };

  updateChatAlreadyOn = (value: boolean) => {
    this.chatAlreadyOn.next(value);
  };

  updateRedirectURL = (value: string) => {
    this.redirectURL.next(value);
  };

  updateOldAllStreams = (value: (Participant | Stream)[]) => {
    this.oldAllStreams.next(value);
    this.notifyMediaChanged('video-streams');
  };

  updateAdminVidID = (value: string) => {
    this.adminVidID.next(value);
  };

  updateStreamNames = (value: Stream[]) => {
    this.streamNames.next(value);
  };

  updateNon_alVideoStreams = (value: Participant[]) => {
    this.non_alVideoStreams.next(value);
  };

  updateSortAudioLoudness = (value: boolean) => {
    this.sortAudioLoudness.next(value);
  };

  updateAudioDecibels = (value: AudioDecibels[]) => {
    this.audioDecibels.next(value);
  };

  updateMixed_alVideoStreams = (value: (Participant | Stream)[]) => {
    this.mixed_alVideoStreams.next(value);
  };

  updateNon_alVideoStreams_muted = (value: Participant[]) => {
    this.non_alVideoStreams_muted.next(value);
  };

  updatePaginatedStreams = (value: (Participant | Stream)[][]) => {
    this.paginatedStreams.next(value);
  };

  updateLocalStreamAudio = (value: MediaStream | null) => {
    this.localStreamAudio.next(value);
    this.notifyMediaChanged('local-audio');
  };

  updateDefAudioID = (value: string) => {
    this.defAudioID.next(value);
  };

  updateUserDefaultAudioInputDevice = (value: string) => {
    this.userDefaultAudioInputDevice.next(value);
  };

  updateUserDefaultAudioOutputDevice = (value: string) => {
    this.userDefaultAudioOutputDevice.next(value);
  };

  updatePrevAudioInputDevice = (value: string) => {
    this.prevAudioInputDevice.next(value);
  };

  updatePrevVideoInputDevice = (value: string) => {
    this.prevVideoInputDevice.next(value);
  };

  updateAudioPaused = (value: boolean) => {
    this.audioPaused.next(value);
  };

  updateMainScreenPerson = (value: string) => {
    this.mainScreenPerson.next(value);
  };

  updateAdminOnMainScreen = (value: boolean) => {
    this.adminOnMainScreen.next(value);
  };

  updateScreenStates = (value: ScreenState[]) => {
    this.screenStates.next(value);
  };

  updatePrevScreenStates = (value: ScreenState[]) => {
    this.prevScreenStates.next(value);
  };

  updateUpdateDateState = (value: number | null) => {
    this.updateDateState.next(value);
  };

  updateLastUpdate = (value: number | null) => {
    this.lastUpdate.next(value);
  };

  updateNForReadjustRecord = (value: number) => {
    this.nForReadjustRecord.next(value);
  };

  updateFixedPageLimit = (value: number) => {
    this.fixedPageLimit.next(value);
  };

  updateRemoveAltGrid = (value: boolean) => {
    this.removeAltGrid.next(value);
  };

  updateNForReadjust = (value: number) => {
    this.nForReadjust.next(value);
  };

  updateLastReorderTime = (value: number) => {
    this.lastReorderTime.next(value);
  };

  updateAudStreamNames = (value: Stream[]) => {
    this.audStreamNames.next(value);
  };

  updateCurrentUserPage = (value: number) => {
    this.currentUserPage.next(value);
  };

  updateMainHeightWidth = (value: number) => {
    this.mainHeightWidth.next(value);
  };

  updatePrevMainHeightWidth = (value: number) => {
    this.prevMainHeightWidth.next(value);
  };

  updatePrevDoPaginate = (value: boolean) => {
    this.prevDoPaginate.next(value);
  };

  updateDoPaginate = (value: boolean) => {
    this.doPaginate.next(value);
  };

  updateShareEnded = (value: boolean) => {
    this.shareEnded.next(value);
  };

  updateLStreams = (value: (Participant | Stream)[]) => {
    this.lStreams.next(value);
  };

  updateChatRefStreams = (value: (Participant | Stream)[]) => {
    this.chatRefStreams.next(value);
  };

  updateControlHeight = (value: number) => {
    this.controlHeight.next(value);
  };

  updateIsWideScreen = (value: boolean) => {
    this.isWideScreen.next(value);
  };

  updateIsMediumScreen = (value: boolean) => {
    this.isMediumScreen.next(value);
  };

  updateIsSmallScreen = (value: boolean) => {
    this.isSmallScreen.next(value);
  };

  updateAddGrid = (value: boolean) => {
    this.addGrid.next(value);
  };

  updateAddAltGrid = (value: boolean) => {
    this.addAltGrid.next(value);
  };

  updateGridRows = (value: number) => {
    this.gridRows.next(value);
  };

  updateGridCols = (value: number) => {
    this.gridCols.next(value);
  };

  updateAltGridRows = (value: number) => {
    this.altGridRows.next(value);
  };

  updateAltGridCols = (value: number) => {
    this.altGridCols.next(value);
  };

  updateNumberPages = (value: number) => {
    this.numberPages.next(value);
  };

  updateCurrentStreams = (value: (Participant | Stream)[]) => {
    this.currentStreams.next(value);
  };

  updateShowMiniView = (value: boolean) => {
    this.showMiniView.next(value);
  };

  updateNStream = (value: MediaStream | null) => {
    this.nStream.next(value);
  };

  updateDefer_receive = (value: boolean) => {
    this.defer_receive.next(value);
  };

  updateAllAudioStreams = (value: (Participant | Stream)[]) => {
    this.allAudioStreams.next(value);
    this.notifyMediaChanged('audio-streams');
  };

  updateRemoteScreenStream = (value: Stream[]) => {
    this.remoteScreenStream.next(value);
  };

  updateScreenProducer = (value: Producer | null) => {
    this.screenProducer.next(value);
  };

  updateLocalScreenProducer = (value: Producer | null) => {
    this.localScreenProducer.next(value);
  };

  updateGotAllVids = (value: boolean) => {
    this.gotAllVids.next(value);
  };

  updatePaginationHeightWidth = (value: number) => {
    this.paginationHeightWidth.next(value);
  };

  updatePaginationDirection = (value: 'horizontal' | 'vertical') => {
    this.paginationDirection.next(value);
  };

  updateGridSizes = (value: GridSizes) => {
    this.gridSizes.next(value);
  };

  updateScreenForceFullDisplay = (value: boolean) => {
    this.screenForceFullDisplay.next(value);
  };

  updateMainGridStream = (value: CustomMediaComponent[]) => {
    this.mainGridStream.next(value);
  };

  updateOtherGridStreams = (value: CustomMediaComponent[][]) => {
    this.otherGridStreams.next(value);
  };

  updateAudioOnlyStreams = (value: CustomMediaComponent[]) => {
    this.audioOnlyStreams.next(value);
    this.notifyMediaChanged('audio-streams');
  };

  updateVideoInputs = (value: MediaDeviceInfo[]) => {
    this.videoInputs.next(value);
  };

  updateAudioInputs = (value: MediaDeviceInfo[]) => {
    this.audioInputs.next(value);
  };

  updateMeetingProgressTime = (value: string) => {
    this.meetingProgressTime.next(value);
  };

  updateMeetingElapsedTime = (value: number) => {
    this.meetingElapsedTime.next(value);
  };

  updateRef_participants = (value: Participant[]) => {
    this.ref_participants.next(value);
  };

  // Messages
  messages = new BehaviorSubject<Message[]>([]);
  startDirectMessage = new BehaviorSubject<boolean>(false);
  directMessageDetails = new BehaviorSubject<Participant | null>(null);
  showMessagesBadge = new BehaviorSubject<boolean>(false);

  // Event Settings
  audioSetting = new BehaviorSubject<string>('allow');
  videoSetting = new BehaviorSubject<string>('allow');
  screenshareSetting = new BehaviorSubject<string>('allow');
  chatSetting = new BehaviorSubject<string>('allow');

  // Translation Settings
  translationSupported = new BehaviorSubject<boolean>(false);
  translationConfig = new BehaviorSubject<TranslationRoomConfig | null>(null);
  mySpokenLanguage = new BehaviorSubject<string>('en');
  mySpokenLanguageEnabled = new BehaviorSubject<boolean>(false);
  myDefaultOutputLanguage = new BehaviorSubject<string | null>(null);
  myDefaultListenLanguage = new BehaviorSubject<string | null>(null);
  listenPreferences = new BehaviorSubject<Map<string, string>>(new Map());
  translationProducerMap = new BehaviorSubject<TranslationProducerMap>({});
  activeTranslationProducerIds = new Set<string>();
  availableTranslationChannels = new BehaviorSubject<
    Map<string, TranslationChannelAvailability>
  >(new Map());
  participantTranslationStates = new BehaviorSubject<Map<string, any>>(new Map());
  speakerTranslationStates = new BehaviorSubject<
    Map<string, SpeakerTranslationState>
  >(new Map());

  // Display Settings
  displayOption = new BehaviorSubject<string>('media');
  autoWave = new BehaviorSubject<boolean>(true);
  forceFullDisplay = new BehaviorSubject<boolean>(true);
  prevForceFullDisplay = new BehaviorSubject<boolean>(false);
  prevMeetingDisplayType = new BehaviorSubject<string>('video');

  // Waiting Room
  waitingRoomFilter = new BehaviorSubject<string>('');
  waitingRoomList = new BehaviorSubject<WaitingRoomParticipant[]>(
    this.useSeed && this.seedData?.waitingList ? this.seedData.waitingList : [],
  );
  waitingRoomCounter = new BehaviorSubject<number>(0);
  filteredWaitingRoomList = new BehaviorSubject<WaitingRoomParticipant[]>(
    this.useSeed && this.seedData?.waitingList ? this.seedData.waitingList : [],
  );

  // Requests
  requestFilter = new BehaviorSubject<string>('');
  requestList = new BehaviorSubject<Request[]>(
    this.useSeed && this.seedData?.requests ? this.seedData.requests : [],
  );
  requestCounter = new BehaviorSubject<number>(0);
  filteredRequestList = new BehaviorSubject<Request[]>(
    this.useSeed && this.seedData?.requests ? this.seedData.requests : [],
  );

  // Total Requests and Waiting Room
  totalReqWait = new BehaviorSubject<number>(0);

  // Alerts
  alertVisible = new BehaviorSubject<boolean>(false);
  alertMessage = new BehaviorSubject<string>('');
  alertType = new BehaviorSubject<'success' | 'danger' | 'info' | 'warning'>('success');
  alertPosition = new BehaviorSubject<
    'top' | 'bottom' | 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'center'
  >('top');
  alertDuration = new BehaviorSubject<number>(3000);

  // Progress Timer
  progressTimerVisible = new BehaviorSubject<boolean>(true);
  progressTimerValue = new BehaviorSubject<number>(0);

  // Menu Modals
  isMenuModalVisible = new BehaviorSubject<boolean>(false);
  isRecordingModalVisible = new BehaviorSubject<boolean>(false);
  isSettingsModalVisible = new BehaviorSubject<boolean>(false);
  isTranslationSettingsModalVisible = new BehaviorSubject<boolean>(false);
  isRequestsModalVisible = new BehaviorSubject<boolean>(false);
  isWaitingModalVisible = new BehaviorSubject<boolean>(false);
  sidebarMessagesTab = new BehaviorSubject<'group' | 'direct'>('group');
  isCoHostModalVisible = new BehaviorSubject<boolean>(false);
  isMediaSettingsModalVisible = new BehaviorSubject<boolean>(false);
  isDisplaySettingsModalVisible = new BehaviorSubject<boolean>(false);
  // Other Modals
  isParticipantsModalVisible = new BehaviorSubject<boolean>(false);
  isMessagesModalVisible = new BehaviorSubject<boolean>(false);
  isConfirmExitModalVisible = new BehaviorSubject<boolean>(false);
  isConfirmHereModalVisible = new BehaviorSubject<boolean>(false);
  private suppressConfirmHereForSession = false;
  isShareEventModalVisible = new BehaviorSubject<boolean>(false);
  isLoadingModalVisible = new BehaviorSubject<boolean>(false);
  activeSidebarContent = new BehaviorSubject<SidebarContent>('none');
  sidebarNavigationStack = new BehaviorSubject<SidebarPanelContent[]>([]);
  modernMenuDarkMode = new BehaviorSubject<boolean>(false);
  private readonly themeStorageKey = 'mediasfu-angular-theme';
  readonly sidebarEmbeddedModalContentStyle: Partial<CSSStyleDeclaration> = {
    border: 'none',
    boxShadow: 'none',
    background: 'transparent',
    borderRadius: '0',
    backdropFilter: 'none',
  };

  resolvePreferredTheme = (): boolean => {
    if (typeof window !== 'undefined') {
      try {
        const storedTheme = window.localStorage.getItem(this.themeStorageKey);
        if (storedTheme === 'dark') {
          return true;
        }
        if (storedTheme === 'light') {
          return false;
        }
      } catch {
        // Ignore storage access failures and fall back to the default room theme.
      }
    }

    return true;
  };

  updateModernThemeDarkMode = (value: boolean) => {
    this.modernMenuDarkMode.next(value);
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(this.themeStorageKey, value ? 'dark' : 'light');
      } catch {
        // Ignore storage access failures and keep the in-memory theme state.
      }
    }
    this.messageWidget = this.buildMessageWidget();
    this.updateButtonState('modernThemeDarkMode', value);
    void this.updateRecordButtons();
    this.updateControlBroadcastButtons();
    this.updateControlChatButtons();
    this.cdr.detectChanges();
  };

  // Recording Options
  recordingMediaOptions = new BehaviorSubject<string>('video');
  recordingAudioOptions = new BehaviorSubject<string>('all');
  recordingVideoOptions = new BehaviorSubject<string>('all');
  recordingVideoType = new BehaviorSubject<string>('fullDisplay');
  recordingVideoOptimized = new BehaviorSubject<boolean>(false);
  recordingDisplayType = new BehaviorSubject<'video' | 'media' | 'all'>('video');
  recordingAddHLS = new BehaviorSubject<boolean>(true);
  recordingNameTags = new BehaviorSubject<boolean>(true);
  recordingBackgroundColor = new BehaviorSubject<string>('#83c0e9');
  recordingNameTagsColor = new BehaviorSubject<string>('#ffffff');
  recordingAddText = new BehaviorSubject<boolean>(false);
  recordingCustomText = new BehaviorSubject<string>('Add Text');
  recordingCustomTextPosition = new BehaviorSubject<string>('top');
  recordingCustomTextColor = new BehaviorSubject<string>('#ffffff');
  recordingOrientationVideo = new BehaviorSubject<string>('landscape');
  clearedToResume = new BehaviorSubject<boolean>(true);
  clearedToRecord = new BehaviorSubject<boolean>(true);
  recordState = new BehaviorSubject<string>('green');
  showRecordButtons = new BehaviorSubject<boolean>(false);
  recordingProgressTime = new BehaviorSubject<string>('00:00:00');
  audioSwitching = new BehaviorSubject<boolean>(false);
  videoSwitching = new BehaviorSubject<boolean>(false);

  // Media States
  videoAlreadyOn = new BehaviorSubject<boolean>(false);
  audioAlreadyOn = new BehaviorSubject<boolean>(false);

  componentSizes = new BehaviorSubject<ComponentSizes>({
    mainHeight: 0,
    otherHeight: 0,
    mainWidth: 0,
    otherWidth: 0,
  });

  // Permissions
  hasCameraPermission = new BehaviorSubject<boolean>(false);
  hasAudioPermission = new BehaviorSubject<boolean>(false);
  panelists = new BehaviorSubject<Participant[]>([]);
  panelistsFocused = new BehaviorSubject<boolean>(false);
  muteOthersMic = new BehaviorSubject<boolean>(false);
  muteOthersCamera = new BehaviorSubject<boolean>(false);
  permissionConfig = new BehaviorSubject<PermissionConfig | null>(null);

  // Transports
  transportCreated = new BehaviorSubject<boolean>(false);
  localTransportCreated = new BehaviorSubject<boolean>(false);
  transportCreatedVideo = new BehaviorSubject<boolean>(false);
  transportCreatedAudio = new BehaviorSubject<boolean>(false);
  transportCreatedScreen = new BehaviorSubject<boolean>(false);
  producerTransport = new BehaviorSubject<Transport | null>(null);
  localProducerTransport = new BehaviorSubject<Transport | null>(null);
  videoProducer = new BehaviorSubject<Producer | null>(null);
  localVideoProducer = new BehaviorSubject<Producer | null>(null);
  params = new BehaviorSubject<ProducerOptions>({} as ProducerOptions);
  videoParams = new BehaviorSubject<ProducerOptions>({} as ProducerOptions);
  audioParams = new BehaviorSubject<ProducerOptions>({} as ProducerOptions);
  audioProducer = new BehaviorSubject<Producer | null>(null);
  audioLevel = new BehaviorSubject<number>(0);
  localAudioProducer = new BehaviorSubject<Producer | null>(null);
  consumerTransports = new BehaviorSubject<TransportType[]>([]);
  consumingTransports = new BehaviorSubject<string[]>([]);

  // Polls
  polls = new BehaviorSubject<Poll[]>(
    this.useSeed && this.seedData?.polls ? this.seedData.polls : [],
  );
  poll = new BehaviorSubject<Poll | null>(null);
  isPollModalVisible = new BehaviorSubject<boolean>(false);

  // Background
  customImage = new BehaviorSubject<string>('');
  selectedImage = new BehaviorSubject<string>('');
  segmentVideo = new BehaviorSubject<MediaStream | null>(null);
  selfieSegmentation = new BehaviorSubject<SelfieSegmentation | null>(null);
  pauseSegmentation = new BehaviorSubject<boolean>(false);
  processedStream = new BehaviorSubject<MediaStream | null>(null);
  keepBackground = new BehaviorSubject<boolean>(false);
  backgroundHasChanged = new BehaviorSubject<boolean>(false);
  virtualStream = new BehaviorSubject<MediaStream | null>(null);
  mainCanvas = new BehaviorSubject<HTMLCanvasElement | null>(null);
  prevKeepBackground = new BehaviorSubject<boolean>(false);
  appliedBackground = new BehaviorSubject<boolean>(false);
  isBackgroundModalVisible = new BehaviorSubject<boolean>(false);
  autoClickBackground = new BehaviorSubject<boolean>(false);

  // Breakout Rooms
  breakoutRooms = new BehaviorSubject<BreakoutParticipant[][]>(
    this.useSeed && this.seedData?.breakoutRooms ? this.seedData.breakoutRooms : [],
  );
  currentRoomIndex = new BehaviorSubject<number>(0);
  canStartBreakout = new BehaviorSubject<boolean>(false);
  breakOutRoomStarted = new BehaviorSubject<boolean>(false);
  breakOutRoomEnded = new BehaviorSubject<boolean>(false);
  hostNewRoom = new BehaviorSubject<number>(-1);
  limitedBreakRoom = new BehaviorSubject<BreakoutParticipant[]>([]);
  mainRoomsLength = new BehaviorSubject<number>(0);
  memberRoom = new BehaviorSubject<number>(-1);
  isBreakoutRoomsModalVisible = new BehaviorSubject<boolean>(false);

  // Whiteboard
  whiteboardUsers = new BehaviorSubject<WhiteboardUser[]>(
    this.useSeed && this.seedData?.whiteboardUsers ? this.seedData.whiteboardUsers : [],
  );
  currentWhiteboardIndex = new BehaviorSubject<number>(0);
  canStartWhiteboard = new BehaviorSubject<boolean>(false);
  whiteboardStarted = new BehaviorSubject<boolean>(false);
  whiteboardEnded = new BehaviorSubject<boolean>(false);
  whiteboardLimit = new BehaviorSubject<number>(4);
  isWhiteboardModalVisible = new BehaviorSubject<boolean>(false);
  isConfigureWhiteboardModalVisible = new BehaviorSubject<boolean>(false);
  shapes = new BehaviorSubject<Shape[]>([]);
  useImageBackground = new BehaviorSubject<boolean>(true);
  redoStack = new BehaviorSubject<Shape[]>([]);
  undoStack = new BehaviorSubject<string[]>([]);
  canvasStream = new BehaviorSubject<MediaStream | null>(null);
  canvasWhiteboard = new BehaviorSubject<HTMLCanvasElement | null>(null);

  // Screenboard
  canvasScreenboard = new BehaviorSubject<HTMLCanvasElement | null>(null);
  processedScreenStream = new BehaviorSubject<MediaStream | null>(null);
  annotateScreenStream = new BehaviorSubject<boolean>(false);
  mainScreenCanvas = new BehaviorSubject<HTMLCanvasElement | null>(null);
  isScreenboardModalVisible = new BehaviorSubject<boolean>(false);

  //state variables for the control buttons
  micActive = new BehaviorSubject<boolean>(
    this.audioAlreadyOn.value ? this.audioAlreadyOn.value : false,
  );
  videoActive = new BehaviorSubject<boolean>(
    this.videoAlreadyOn.value ? this.videoAlreadyOn.value : false,
  );
  screenShareActive = new BehaviorSubject<boolean>(false);
  endCallActive = new BehaviorSubject<boolean>(false);
  participantsActive = new BehaviorSubject<boolean>(false);
  menuActive = new BehaviorSubject<boolean>(false);
  commentsActive = new BehaviorSubject<boolean>(false);

  // Update functions
  updateMessages = (value: Message[]) => {
    this.messages.next(value);
  };

  updateStartDirectMessage = (value: boolean) => {
    this.startDirectMessage.next(value);
  };

  updateDirectMessageDetails = (value: Participant | null) => {
    this.directMessageDetails.next(value);
  };

  updateShowMessagesBadge = (value: boolean) => {
    this.showMessagesBadge.next(value);
  };

  updateAudioSetting = (value: string) => {
    this.audioSetting.next(value);
  };

  updateVideoSetting = (value: string) => {
    this.videoSetting.next(value);
  };

  updateScreenshareSetting = (value: string) => {
    this.screenshareSetting.next(value);
  };

  updateChatSetting = (value: string) => {
    this.chatSetting.next(value);
  };

  updateDisplayOption = (value: string) => {
    this.displayOption.next(value);
  };

  updateAutoWave = (value: boolean) => {
    this.autoWave.next(value);
  };

  updateForceFullDisplay = (value: boolean) => {
    this.forceFullDisplay.next(value);
  };

  updateShowSubtitlesOnCards = (value: boolean) => {
    this.liveSubtitleService.setShowSubtitlesOnCards(value);
  };

  private getShowSubtitlesOnCardsState(): boolean {
    return this.liveSubtitleService?.getShowSubtitlesOnCards?.() ?? true;
  }

  updatePrevForceFullDisplay = (value: boolean) => {
    this.prevForceFullDisplay.next(value);
  };

  updatePrevMeetingDisplayType = (value: string) => {
    this.prevMeetingDisplayType.next(value);
  };

  updateWaitingRoomCounter = (value: number) => {
    this.waitingRoomCounter.next(value);
  };

  updateWaitingRoomFilter = (value: string) => {
    this.waitingRoomFilter.next(value);
  };

  updateWaitingRoomList = (value: WaitingRoomParticipant[]) => {
    this.waitingRoomList.next(value);
    this.filteredWaitingRoomList.next(value);
    this.waitingRoomCounter.next(value.length);
  };

  onWaitingRoomFilterChange = (value: string) => {
    if (value !== '' && value.length > 0) {
      const filteredWaitingRoom = this.waitingRoomList
        .getValue()
        .filter((waitingRoom: WaitingRoomParticipant) => {
          return waitingRoom.name.toLowerCase().includes(value.toLowerCase());
        });
      this.filteredWaitingRoomList.next(filteredWaitingRoom);
      this.waitingRoomCounter.next(filteredWaitingRoom.length);
    } else {
      this.filteredWaitingRoomList.next(this.waitingRoomList.getValue());
      this.waitingRoomCounter.next(this.waitingRoomList.getValue().length);
    }
  };

  onWaitingRoomClose = () => {
    this.updateIsWaitingModalVisible(false);
  };

  updateRequestCounter = (value: number) => {
    this.requestCounter.next(value);
  };

  updateRequestFilter = (value: string) => {
    this.requestFilter.next(value);
  };

  updateRequestList = (value: Request[]) => {
    this.requestList.next(value);
    this.filteredRequestList.next(value);
    this.requestCounter.next(value.length);
  };

  onRequestFilterChange = (value: string) => {
    if (value !== '' && value.length > 0) {
      const filteredRequest = this.requestList.getValue().filter((request: Request) => {
        return request?.name?.toLowerCase().includes(value.toLowerCase());
      });
      this.filteredRequestList.next(filteredRequest);
      this.requestCounter.next(filteredRequest.length);
    } else {
      this.filteredRequestList.next(this.requestList.getValue());
      this.requestCounter.next(this.requestList.getValue().length);
    }
  };

  onRequestClose = () => {
    this.updateIsRequestsModalVisible(false);
  };

  updateTotalReqWait = (value: number) => {
    this.totalReqWait.next(value);
  };

  updateAlertVisible = (value: boolean) => {
    this.alertVisible.next(value);
  };

  updateAlertMessage = (value: string) => {
    this.alertMessage.next(value);
  };

  updateAlertType = (value: 'success' | 'danger' | 'info' | 'warning') => {
    this.alertType.next(value);
  };

  updateAlertPosition = (
    value: 'top' | 'bottom' | 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'center',
  ) => {
    this.alertPosition.next(value);
  };

  updateAlertDuration = (value: number) => {
    this.alertDuration.next(value);
  };

  updateProgressTimerVisible = (value: boolean) => {
    this.progressTimerVisible.next(value);
  };

  updateProgressTimerValue = (value: number) => {
    this.progressTimerValue.next(value);
  };

  updateIsMenuModalVisible = (value: boolean) => {
    if (this.shouldUseSidebar()) {
      if (value) {
        this.updateActiveSidebarContent(
          'menu',
          this.activeSidebarContent.value !== 'none' && this.activeSidebarContent.value !== 'menu',
        );
        return;
      }

      if (this.activeSidebarContent.value === 'menu') {
        this.closeSidebar();
        return;
      }
    }

    if (value) {
      this.resetSidebarManagedModals();
      this.activeSidebarContent.next('menu');
      this.sidebarNavigationStack.next([]);
      this.isMenuModalVisible.next(true);
      this.cdr.detectChanges();
      return;
    }

    if (this.isMenuModalVisible.value) {
      this.resetSidebarManagedModals();
      this.activeSidebarContent.next('none');
      this.sidebarNavigationStack.next([]);
      this.cdr.detectChanges();
      return;
    }

    this.isMenuModalVisible.next(false);
  };

  private initialControlHeight(): number {
    const currentHeight = typeof window !== 'undefined' && window.innerHeight > 0
      ? window.innerHeight
      : 667;

    return Number((40 / currentHeight).toFixed(3));
  }

  shouldUseSidebar = (): boolean => {
    return (
      this.hasStandardUI &&
      window.innerWidth >= 1200 &&
      this.checkOrientation() === 'landscape'
    );
  };

  private isMobileMenuShellActive = (): boolean => {
    return !this.shouldUseSidebar() && this.isMenuModalVisible.value;
  };

  private isMobileMenuPanelContent = (content: SidebarPanelContent): boolean => {
    switch (content) {
      case 'shareEvent':
      case 'recording':
      case 'eventSettings':
      case 'translation':
      case 'requests':
      case 'waiting':
      case 'coHost':
      case 'mediaSettings':
      case 'background':
      case 'displaySettings':
      case 'poll':
      case 'breakoutRooms':
      case 'configureWhiteboard':
        return true;
      default:
        return false;
    }
  };

  mobileMenuShellContent = (): SidebarContent => {
    if (!this.isMobileMenuShellActive()) {
      return 'none';
    }

    if (
      this.activeSidebarContent.value === 'none' ||
      this.activeSidebarContent.value === 'menu'
    ) {
      return 'menu';
    }

    return this.isMobileMenuPanelContent(this.activeSidebarContent.value)
      ? this.activeSidebarContent.value
      : 'menu';
  };

  private updateActiveMobileMenuContent = async (
    content: SidebarPanelContent,
    pushCurrent = false,
  ) => {
    if (!this.isMobileMenuShellActive() || !this.isMobileMenuPanelContent(content)) {
      return;
    }

    const current = this.mobileMenuShellContent();
    if (current === content) {
      return;
    }

    if (!(await this.prepareSidebarContent(content))) {
      return;
    }

    if (pushCurrent && current !== 'none') {
      this.sidebarNavigationStack.next([...this.sidebarNavigationStack.value, current]);
    } else if (!pushCurrent) {
      this.sidebarNavigationStack.next([]);
    }

    this.activeSidebarContent.next(content);
    this.resetSidebarManagedModals({ preserveMenuModal: true });
    this.isMenuModalVisible.next(true);
    this.cdr.detectChanges();
  };

  isSidebarVisible = (): boolean => {
    return this.shouldUseSidebar() && this.activeSidebarContent.value !== 'none';
  };

  sidebarWidth = (): number => {
    const preferredWidth = Math.round(window.innerWidth * 0.22);
    return Math.max(304, Math.min(420, preferredWidth));
  };

  mainScreenWidthFraction = (): number => {
    if (!this.isSidebarVisible()) {
      return 1;
    }

    const availableWidth = window.innerWidth - this.sidebarWidth();
    return Math.max(0, availableWidth / window.innerWidth);
  };

  subAspectWidthFraction = (): number => 1;

  private sidebarTitleForContent = (content: SidebarContent): string => {
    switch (content) {
      case 'participants':
        return 'Participants';
      case 'messages':
        return 'Messages';
      case 'menu':
        return 'Menu';
      case 'shareEvent':
        return 'Share Event';
      case 'recording':
        return 'Recording';
      case 'eventSettings':
        return 'Event Settings';
      case 'translation':
        return 'Translation';
      case 'requests':
        return 'Requests';
      case 'waiting':
        return 'Waiting Room';
      case 'coHost':
        return 'Co-host';
      case 'mediaSettings':
        return 'Media Settings';
      case 'background':
        return 'Virtual Background';
      case 'displaySettings':
        return 'Display Settings';
      case 'poll':
        return 'Polls';
      case 'breakoutRooms':
        return 'Breakout Rooms';
      case 'configureWhiteboard':
        return 'Whiteboard';
      default:
        return 'Panel';
    }
  };

  sidebarTitle = (): string => this.sidebarTitleForContent(this.activeSidebarContent.value);

  mobileMenuUsesSharedHeader = (): boolean => {
    switch (this.mobileMenuShellContent()) {
      case 'menu':
      case 'shareEvent':
      case 'recording':
      case 'eventSettings':
      case 'requests':
      case 'waiting':
      case 'coHost':
      case 'mediaSettings':
      case 'displaySettings':
      case 'poll':
        return true;
      default:
        return false;
    }
  };

  mobileMenuShowsBackButton = (): boolean => {
    return (
      this.mobileMenuUsesSharedHeader() &&
      this.mobileMenuShellContent() !== 'menu' &&
      this.sidebarNavigationStack.value.length > 0
    );
  };

  sidebarBackLabel = (): string => {
    const previous = this.sidebarNavigationStack.value[this.sidebarNavigationStack.value.length - 1];
    return previous ? `Back to ${this.sidebarTitleForContent(previous)}` : 'Back';
  };

  sidebarBadgeText = (): number | null => {
    switch (this.activeSidebarContent.value) {
      case 'participants':
        return this.filteredParticipants.value.length;
      case 'requests':
        return this.requestCounter.value;
      case 'waiting':
        return this.waitingRoomCounter.value;
      default:
        return null;
    }
  };

  sidebarPlaceholderCopy = (): string => {
    switch (this.activeSidebarContent.value) {
      case 'participants':
        return 'Desktop sidebar plumbing is active. The modern participants panel will render here in the next slice while mobile keeps the classic modal path.';
      case 'messages':
        return 'Desktop sidebar plumbing is active. The modern messages panel will render here in the next slice while mobile keeps the classic modal path.';
      case 'menu':
        return 'Desktop sidebar plumbing is active. Menu-launched panels will route through this shell on wide landscape layouts while smaller screens continue using the classic modal flow.';
      case 'translation':
      case 'background':
      case 'breakoutRooms':
      case 'configureWhiteboard':
        return 'Desktop sidebar plumbing is active. This panel now renders inside the shared sidebar shell on wide landscape layouts.';
      default:
        return 'Desktop sidebar plumbing is active.';
    }
  };

  sidebarThemeVars = (): Record<string, string> => {
    if (this.modernMenuDarkMode.value) {
      return {
        '--ms-modern-panel-surface-elevated': 'rgba(15, 27, 49, 0.9)',
        '--ms-modern-panel-surface': 'rgba(10, 18, 33, 0.82)',
        '--ms-modern-text-primary': '#f8fafc',
        '--ms-modern-text-secondary': 'rgba(226, 232, 240, 0.78)',
        '--ms-modern-text-muted': 'rgba(203, 213, 225, 0.7)',
        '--ms-modern-border-subtle': 'rgba(148, 163, 184, 0.18)',
        '--ms-modern-border-strong': 'rgba(96, 165, 250, 0.32)',
        '--ms-modern-accent-strong': '#8bdbff',
        '--ms-modern-shadow-panel': '0 24px 64px rgba(2, 8, 23, 0.3)',
      };
    }

    return {
      '--ms-modern-panel-surface-elevated': 'rgba(255, 255, 255, 0.94)',
      '--ms-modern-panel-surface': 'rgba(255, 255, 255, 0.82)',
      '--ms-modern-text-primary': '#10233f',
      '--ms-modern-text-secondary': 'rgba(16, 35, 63, 0.78)',
      '--ms-modern-text-muted': 'rgba(59, 78, 104, 0.72)',
      '--ms-modern-border-subtle': 'rgba(120, 143, 173, 0.28)',
      '--ms-modern-border-strong': 'rgba(46, 108, 188, 0.34)',
      '--ms-modern-accent-strong': '#0d5ca8',
      '--ms-modern-shadow-panel': '0 24px 64px rgba(14, 30, 53, 0.16)',
    };
  };

  private resetSidebarManagedModals = (
    options: { preserveMenuModal?: boolean } = {},
  ) => {
    if (!options.preserveMenuModal) {
      this.isMenuModalVisible.next(false);
    }
    this.isMessagesModalVisible.next(false);
    this.isParticipantsModalVisible.next(false);
    this.isShareEventModalVisible.next(false);
    this.isRecordingModalVisible.next(false);
    this.isSettingsModalVisible.next(false);
    this.isTranslationSettingsModalVisible.next(false);
    this.isRequestsModalVisible.next(false);
    this.isWaitingModalVisible.next(false);
    this.isCoHostModalVisible.next(false);
    this.isMediaSettingsModalVisible.next(false);
    this.isBackgroundModalVisible.next(false);
    this.isDisplaySettingsModalVisible.next(false);
    this.isPollModalVisible.next(false);
    this.isBreakoutRoomsModalVisible.next(false);
    this.isConfigureWhiteboardModalVisible.next(false);
  };

  private prepareSidebarMediaSettings = async (): Promise<boolean> => {
    const mediaDevicesApi = typeof navigator !== 'undefined' ? navigator.mediaDevices : undefined;

    if (typeof mediaDevicesApi?.enumerateDevices !== 'function') {
      return true;
    }

    void this.launchMediaSettings.launchMediaSettings({
      updateIsMediaSettingsModalVisible: () => undefined,
      isMediaSettingsModalVisible: false,
      audioInputs: this.audioInputs.value,
      videoInputs: this.videoInputs.value,
      updateAudioInputs: this.updateAudioInputs.bind(this),
      updateVideoInputs: this.updateVideoInputs.bind(this),
    }).catch((error) => {
      console.log('Error preparing media settings sidebar', error);
    });

    return true;
  };

  private prepareSidebarContent = async (content: SidebarPanelContent): Promise<boolean> => {
    if (content === 'mediaSettings') {
      return this.prepareSidebarMediaSettings();
    }

    if (content === 'recording') {
      let shouldOpen = false;

      this.launchRecording.launchRecording({
        updateIsRecordingModalVisible: (visible: boolean) => {
          shouldOpen = visible;
        },
        isRecordingModalVisible: false,
        showAlert: this.showAlert.bind(this),
        stopLaunchRecord: this.stopLaunchRecord.value,
        canLaunchRecord: this.canLaunchRecord.value,
        recordingAudioSupport: this.recordingAudioSupport.value,
        recordingVideoSupport: this.recordingVideoSupport.value,
        updateCanRecord: this.updateCanRecord.bind(this),
        updateClearedToRecord: this.updateClearedToRecord.bind(this),
        recordStarted: this.recordStarted.value,
        recordPaused: this.recordPaused.value,
        localUIMode: this.localUIMode.value,
      });

      return shouldOpen;
    }

    return true;
  };

  openSidebarBackground = () => {
    if (this.isMobileMenuShellActive()) {
      void this.updateActiveMobileMenuContent('background', true);
      return;
    }

    void this.updateActiveSidebarContent('background', true);
  };

  private openMenuPanelContent = (content: SidebarPanelContent): boolean => {
    if (this.shouldUseSidebar()) {
      void this.updateActiveSidebarContent(
        content,
        this.activeSidebarContent.value !== 'none' && this.activeSidebarContent.value !== content,
      );
      return true;
    }

    if (this.isMobileMenuShellActive()) {
      void this.updateActiveMobileMenuContent(
        content,
        this.mobileMenuShellContent() !== 'none' && this.mobileMenuShellContent() !== content,
      );
      return true;
    }

    return false;
  };

  private handleSidebarModalVisibility = (
    content: SidebarPanelContent,
    value: boolean,
    options: {
      onOpen?: () => void;
      onClose?: () => void;
    } = {},
  ): boolean => {
    const shouldUseSidebar = this.shouldUseSidebar();
    const shouldUseMobileMenuShell =
      !shouldUseSidebar && this.isMobileMenuShellActive() && this.isMobileMenuPanelContent(content);

    if (!shouldUseSidebar && !shouldUseMobileMenuShell) {
      return false;
    }

    if (value) {
      options.onOpen?.();

      if (shouldUseSidebar) {
        void this.updateActiveSidebarContent(
          content,
          this.activeSidebarContent.value !== 'none' && this.activeSidebarContent.value !== content,
        );
      } else {
        void this.updateActiveMobileMenuContent(
          content,
          this.mobileMenuShellContent() !== 'none' && this.mobileMenuShellContent() !== content,
        );
      }

      return true;
    }

    if (this.activeSidebarContent.value === content) {
      if (this.sidebarNavigationStack.value.length > 0) {
        this.sidebarNavigateBack();
      } else if (shouldUseSidebar) {
        this.closeSidebar();
      } else {
        this.activeSidebarContent.next('menu');
        this.cdr.detectChanges();
      }
      options.onClose?.();
      return true;
    }

    return false;
  };

  closeSidebar = () => {
    this.resetSidebarManagedModals();
    this.activeSidebarContent.next('none');
    this.sidebarNavigationStack.next([]);
    this.cdr.detectChanges();
  };

  updateActiveSidebarContent = async (
    content: SidebarPanelContent,
    pushCurrent = false,
  ) => {
    if (!this.shouldUseSidebar()) {
      return;
    }

    const current = this.activeSidebarContent.value;
    if (current === content) {
      this.closeSidebar();
      return;
    }

    if (!(await this.prepareSidebarContent(content))) {
      return;
    }

    if (pushCurrent && current !== 'none') {
      this.sidebarNavigationStack.next([...this.sidebarNavigationStack.value, current]);
    } else if (!pushCurrent) {
      this.sidebarNavigationStack.next([]);
    }

    this.activeSidebarContent.next(content);
    this.resetSidebarManagedModals();
    this.cdr.detectChanges();
  };

  preferredSidebarMessagesTab = (): 'group' | 'direct' => {
    if (this.startDirectMessage.value || this.directMessageDetails.value) {
      return 'direct';
    }

    return this.eventType.value === 'webinar' || this.eventType.value === 'conference'
      ? 'direct'
      : 'group';
  };

  updateSidebarMessagesTab = (value: 'group' | 'direct') => {
    this.sidebarMessagesTab.next(value);
    if (value === 'group') {
      this.updateStartDirectMessage(false);
    }
  };

  sidebarDirectMessages = (): Message[] => {
    let chatValue = false;
    try {
      chatValue =
        this.coHostResponsibility.value.find((item: any) => item.name == 'chat')?.value || false;
    } catch {
      chatValue = false;
    }

    return this.messages.value.filter(
      (message) =>
        !message.group &&
        (
          message.sender == this.member.value ||
          message.receivers.includes(this.member.value) ||
          this.islevel.value == '2' ||
          (this.coHost.value == this.member.value && chatValue == true)
        ),
    );
  };

  sidebarGroupMessages = (): Message[] => {
    return this.messages.value.filter((message) => message.group);
  };

  canShowSidebarParticipantList = (): boolean => {
    let participantsValue = false;
    try {
      participantsValue =
        this.coHostResponsibility.value.find((item: any) => item.name === 'participants')?.value ||
        false;
    } catch {
      participantsValue = false;
    }

    return (
      this.islevel.value === '2' ||
      (this.coHost.value === this.member.value && participantsValue === true)
    );
  };

  handleSidebarParticipantFilter = (event: Event) => {
    const value = (event.target as HTMLInputElement).value;
    this.onParticipantsFilterChange(value);
    this.cdr.detectChanges();
  };

  sidebarNavigateBack = () => {
    const nextStack = [...this.sidebarNavigationStack.value];
    const previous = nextStack.pop();

    if (!previous) {
      this.closeSidebar();
      return;
    }

    this.sidebarNavigationStack.next(nextStack);
    this.activeSidebarContent.next(previous);
    this.cdr.detectChanges();
  };

  updateIsRecordingModalVisible = (value: boolean) => {
    if (
      this.handleSidebarModalVisibility('recording', value, {
        onOpen: () => {
          this.updateConfirmedToRecord(false);
        },
        onClose: () => {
          if (
            this.clearedToRecord.getValue() &&
            this.clearedToResume.getValue() &&
            this.recordStarted.getValue()
          ) {
            this.updateShowRecordButtons(true);
          }
        },
      })
    ) {
      return;
    }

    this.isRecordingModalVisible.next(value);
    if (value) {
      this.updateConfirmedToRecord(false);
    } else {
      if (
        this.clearedToRecord.getValue() &&
        this.clearedToResume.getValue() &&
        this.recordStarted.getValue()
      ) {
        this.updateShowRecordButtons(true);
      }
    }
  };

  updateIsSettingsModalVisible = (value: boolean) => {
    if (this.handleSidebarModalVisibility('eventSettings', value)) {
      return;
    }

    this.isSettingsModalVisible.next(value);
  };

  updateTranslationSupported = (value: boolean) => {
    this.translationSupported.next(value);
    if (!value) {
      this.translationConfig.next(null);
    }
  };

  updateTranslationConfig = (value: TranslationRoomConfig | null) => {
    this.translationConfig.next(value);
  };

  updateMySpokenLanguage = (value: string) => {
    this.mySpokenLanguage.next(value);
  };

  updateMySpokenLanguageEnabled = (value: boolean) => {
    this.mySpokenLanguageEnabled.next(value);
  };

  updateMyDefaultOutputLanguage = (value: string | null) => {
    this.myDefaultOutputLanguage.next(value);
  };

  updateMyDefaultListenLanguage = (value: string | null) => {
    this.myDefaultListenLanguage.next(value);
  };

  updateListenPreferences = (
    value: Map<string, string> | ((prev: Map<string, string>) => Map<string, string>)
  ) => {
    this.listenPreferences.next(
      typeof value === 'function' ? value(this.listenPreferences.value) : value,
    );
  };

  updateTranslationProducerMap = (
    value:
      | TranslationProducerMap
      | ((prev: TranslationProducerMap) => TranslationProducerMap)
  ) => {
    this.translationProducerMap.next(
      typeof value === 'function' ? value(this.translationProducerMap.value) : value,
    );
  };

  updateAvailableTranslationChannels = (
    speakerId: string,
    languages: string[],
    originalProducerId: string,
  ) => {
    const next = new Map(this.availableTranslationChannels.value);
    next.set(speakerId, { languages, originalProducerId });
    this.availableTranslationChannels.next(next);
  };

  updateParticipantTranslationState = (memberId: string, state: any) => {
    const next = new Map(this.participantTranslationStates.value);
    next.set(memberId, state);
    this.participantTranslationStates.next(next);
  };

  updateSpeakerTranslationState = (
    speakerId: string,
    outputLanguage: string | null,
    originalProducerId: string,
    options: SpeakerTranslationStateUpdateOptions = {},
  ) => {
    const next = new Map(this.speakerTranslationStates.value);

    if (outputLanguage) {
      next.set(speakerId, {
        speakerId,
        speakerName: options.speakerName ?? speakerId,
        inputLanguage: options.inputLanguage ?? 'en',
        outputLanguage,
        originalProducerId,
        enabled: options.enabled ?? true,
      });
    } else {
      next.delete(speakerId);
    }

    this.speakerTranslationStates.next(next);
  };

  private syncSpeakerTranslationStatesFromMembers = (members: Participant[]) => {
    members.forEach((participant) => {
      const translationParticipant = participant as TranslationAwareParticipant;
      const speakerId = translationParticipant.name;

      if (!speakerId || speakerId === this.member.value) {
        return;
      }

      if (
        translationParticipant.translationEnabled &&
        translationParticipant.translationDefaultOutputLanguage &&
        translationParticipant.translationOriginalProducerId
      ) {
        this.updateSpeakerTranslationState(
          speakerId,
          translationParticipant.translationDefaultOutputLanguage,
          translationParticipant.translationOriginalProducerId,
          {
            speakerName: speakerId,
            inputLanguage: translationParticipant.translationInputLanguage ?? 'en',
            enabled: true,
          },
        );
      }
    });
  };

  private getTranslationConsumerSwitchParameters = () => ({
    consumerTransports: this.consumerTransports.value,
    roomName: this.roomName.value,
    member: this.member.value,
    updateConsumerTransports: this.updateConsumerTransports.bind(this),
    breakOutRoomStarted: this.breakOutRoomStarted.value,
    breakOutRoomEnded: this.breakOutRoomEnded.value,
    breakoutRooms: this.breakoutRooms.value,
    limitedBreakRoom: this.limitedBreakRoom.value,
    participants: this.participants.value,
    ref_participants: this.ref_participants.value,
    islevel: this.islevel.value,
    eventType: this.eventType.value,
    hostNewRoom: this.hostNewRoom.value,
    speakerTranslationStates: this.speakerTranslationStates.value,
  });

  private resolveOriginalProducerIdForSpeaker = (speakerId: string): string | null => {
    const activeSpeakerState = this.speakerTranslationStates.value.get(speakerId);
    if (activeSpeakerState?.originalProducerId) {
      return activeSpeakerState.originalProducerId;
    }

    const availableChannel = this.availableTranslationChannels.value.get(speakerId);
    if (availableChannel?.originalProducerId) {
      return availableChannel.originalProducerId;
    }

    return this.translationConsumerSwitch.findOriginalProducerForSpeaker(
      speakerId,
      this.allAudioStreams.value as Array<{ producerId: string; name?: string }>,
    );
  };

  private startConsumingTranslation = async (
    producerId: string,
    speakerId: string,
    language: string,
    originalProducerId?: string,
    nsock?: Socket,
  ) => {
    const activeSocket = nsock ?? this.socket.value;
    if (!activeSocket) {
      return;
    }

    if (originalProducerId) {
      const existingTranslations = this.translationProducerMap.value?.[originalProducerId];
      if (existingTranslations) {
        const languagesToClose: string[] = [];

        for (const [existingLanguage, existingProducerId] of Object.entries(existingTranslations)) {
          if (
            existingProducerId === producerId ||
            existingLanguage.toLowerCase() === language.toLowerCase()
          ) {
            continue;
          }

          await this.stopConsumingTranslationProducer(existingProducerId);
          languagesToClose.push(existingLanguage);
        }

        if (languagesToClose.length > 0) {
          this.updateTranslationProducerMap((prev) => {
            const next = { ...prev };
            const currentMap = { ...(next[originalProducerId] || {}) };

            languagesToClose.forEach((existingLanguage) => {
              delete currentMap[existingLanguage];
            });

            if (Object.keys(currentMap).length === 0) {
              delete next[originalProducerId];
            } else {
              next[originalProducerId] = currentMap;
            }

            return next;
          });
        }
      }
    }

    if (originalProducerId) {
      await this.pauseOriginalTranslationProducer(originalProducerId, speakerId);
    }

    this.activeTranslationProducerIds.add(producerId);

    const parameters = {
      ...this.getAllParams(),
      ...this.mediaSFUFunctions(),
      activeTranslationProducerIds: this.activeTranslationProducerIds,
      speakerTranslationStates: this.speakerTranslationStates.value,
    };

    await this.signalNewConsumerTransport.signalNewConsumerTransport({
      remoteProducerId: producerId,
      islevel: this.islevel.value,
      nsock: activeSocket,
      parameters,
    });

    if (originalProducerId) {
      this.updateTranslationProducerMap((prev) => ({
        ...prev,
        [originalProducerId]: {
          ...(prev[originalProducerId] || {}),
          [language]: producerId,
        },
      }));
    }
  };

  private pauseTranslatedOriginalsForMembers = async (members: Participant[]) => {
    for (const participant of members) {
      const translationParticipant = participant as TranslationAwareParticipant;
      const speakerId = translationParticipant.name;

      if (
        !speakerId ||
        speakerId === this.member.value ||
        !translationParticipant.translationEnabled ||
        !translationParticipant.translationDefaultOutputLanguage ||
        !translationParticipant.translationOriginalProducerId
      ) {
        continue;
      }

      await this.pauseOriginalTranslationProducer(
        translationParticipant.translationOriginalProducerId,
        speakerId,
      );
    }
  };

  private pauseOriginalTranslationProducer = async (
    originalProducerId: string,
    speakerId: string,
  ) => {
    await this.translationConsumerSwitch.pauseOriginalProducer({
      originalProducerId,
      speakerId,
      parameters: this.getTranslationConsumerSwitchParameters(),
    });
  };

  private resumeOriginalTranslationProducer = async (
    originalProducerId: string,
    speakerId: string,
  ) => {
    await this.translationConsumerSwitch.resumeOriginalProducer({
      originalProducerId,
      speakerId,
      parameters: this.getTranslationConsumerSwitchParameters(),
    });
  };

  private stopConsumingTranslationProducer = async (producerId: string) => {
    const transportIndex = this.consumerTransports.value.findIndex(
      (transport) => transport.producerId === producerId,
    );

    if (transportIndex === -1) {
      return;
    }

    const transport = this.consumerTransports.value[transportIndex];

    if (transport.socket_ && transport.serverConsumerTransportId) {
      transport.socket_.emit(
        'consumer-close',
        { serverConsumerId: transport.serverConsumerTransportId },
        () => {},
      );
    }

    transport.consumer?.close();

    const updatedConsumerTransports = this.consumerTransports.value.filter(
      (_, index) => index !== transportIndex,
    );
    this.updateConsumerTransports(updatedConsumerTransports);
    this.updateConsumingTransports(
      this.consumingTransports.value.filter((activeProducerId) => activeProducerId !== producerId),
    );
    this.activeTranslationProducerIds.delete(producerId);
  };

  private stopConsumingTranslationSelection = async (
    speakerId: string,
    language: string,
  ) => {
    const originalProducerId = this.resolveOriginalProducerIdForSpeaker(speakerId);
    if (!originalProducerId) {
      return;
    }

    const producerId = this.translationProducerMap.value?.[originalProducerId]?.[language];
    if (!producerId) {
      return;
    }

    await this.stopConsumingTranslationProducer(producerId);
  };

  private stopConsumingTranslationForSpeaker = async (speakerId: string) => {
    const originalProducerId = this.resolveOriginalProducerIdForSpeaker(speakerId);
    if (!originalProducerId) {
      return;
    }

    const languageMap = this.translationProducerMap.value?.[originalProducerId] || {};
    for (const producerId of Object.values(languageMap)) {
      await this.stopConsumingTranslationProducer(producerId);
    }

    this.updateTranslationProducerMap((prev) => {
      const next = { ...prev };
      delete next[originalProducerId];
      return next;
    });
  };

  updateIsTranslationSettingsModalVisible = (value: boolean) => {
    if (this.handleSidebarModalVisibility('translation', value)) {
      return;
    }

    this.isTranslationSettingsModalVisible.next(value);
  };

  updateIsRequestsModalVisible = (value: boolean) => {
    if (this.handleSidebarModalVisibility('requests', value)) {
      return;
    }

    this.isRequestsModalVisible.next(value);
  };

  updateIsWaitingModalVisible = (value: boolean) => {
    if (this.handleSidebarModalVisibility('waiting', value)) {
      return;
    }

    this.isWaitingModalVisible.next(value);
  };

  updateIsCoHostModalVisible = (value: boolean) => {
    if (this.handleSidebarModalVisibility('coHost', value)) {
      return;
    }

    this.isCoHostModalVisible.next(value);
  };

  updateIsMediaSettingsModalVisible = (value: boolean) => {
    if (this.handleSidebarModalVisibility('mediaSettings', value)) {
      return;
    }

    this.isMediaSettingsModalVisible.next(value);
  };

  updateIsDisplaySettingsModalVisible = (value: boolean) => {
    if (this.handleSidebarModalVisibility('displaySettings', value)) {
      return;
    }

    this.isDisplaySettingsModalVisible.next(value);
  };

  updateIsParticipantsModalVisible = (value: boolean) => {
    if (this.handleSidebarModalVisibility('participants', value)) {
      return;
    }

    this.isParticipantsModalVisible.next(value);
  };

  updateIsMessagesModalVisible = (value: boolean) => {
    if (
      this.handleSidebarModalVisibility('messages', value, {
        onOpen: () => {
          this.updateSidebarMessagesTab(this.preferredSidebarMessagesTab());
        },
        onClose: () => {
          this.updateShowMessagesBadge(false);
        },
      })
    ) {
      return;
    }

    this.isMessagesModalVisible.next(value);
    if (!value) {
      this.updateShowMessagesBadge(false);
    }
  };

  updateIsConfirmExitModalVisible = (value: boolean) => {
    this.isConfirmExitModalVisible.next(value);
  };

  updateIsConfirmHereModalVisible = (value: boolean) => {
    this.isConfirmHereModalVisible.next(value);
  };

  updateIsLoadingModalVisible = (value: boolean) => {
    this.isLoadingModalVisible.next(value);
  };

  updateIsShareEventModalVisible = (value: boolean) => {
    if (this.handleSidebarModalVisibility('shareEvent', value)) {
      return;
    }

    this.isShareEventModalVisible.next(value);
  };

  updateRecordingMediaOptions = (value: string) => {
    this.recordingMediaOptions.next(value);
    this.clearedToRecord.next(false);
  };

  updateRecordingAudioOptions = (value: string) => {
    this.recordingAudioOptions.next(value);
    this.clearedToRecord.next(false);
  };

  updateRecordingVideoOptions = (value: string) => {
    this.recordingVideoOptions.next(value);
    this.clearedToRecord.next(false);
  };

  updateRecordingVideoType = (value: string) => {
    this.recordingVideoType.next(value);
    this.clearedToRecord.next(false);
  };

  updateRecordingVideoOptimized = (value: boolean) => {
    this.recordingVideoOptimized.next(value);
    this.clearedToRecord.next(false);
  };

  updateRecordingDisplayType = (value: 'video' | 'media' | 'all') => {
    this.recordingDisplayType.next(value);
    this.clearedToRecord.next(false);
  };

  updateRecordingAddHLS = (value: boolean) => {
    this.recordingAddHLS.next(value);
    this.clearedToRecord.next(false);
  };

  updateRecordingAddText = (value: boolean) => {
    this.recordingAddText.next(value);
    this.clearedToRecord.next(false);
  };

  updateRecordingCustomText = (value: string) => {
    this.recordingCustomText.next(value);
    this.clearedToRecord.next(false);
  };

  updateRecordingCustomTextPosition = (value: string) => {
    this.recordingCustomTextPosition.next(value);
    this.clearedToRecord.next(false);
  };

  updateRecordingCustomTextColor = (value: string) => {
    this.recordingCustomTextColor.next(value);
    this.clearedToRecord.next(false);
  };

  updateRecordingNameTags = (value: boolean) => {
    this.recordingNameTags.next(value);
    this.clearedToRecord.next(false);
  };

  updateRecordingBackgroundColor = (value: string) => {
    this.recordingBackgroundColor.next(value);
    this.clearedToRecord.next(false);
  };

  updateRecordingNameTagsColor = (value: string) => {
    this.recordingNameTagsColor.next(value);
    this.clearedToRecord.next(false);
  };

  updateRecordingOrientationVideo = (value: string) => {
    this.recordingOrientationVideo.next(value);
    this.clearedToRecord.next(false);
  };

  updateClearedToResume = (value: boolean) => {
    this.clearedToResume.next(value);
  };

  updateClearedToRecord = (value: boolean) => {
    this.clearedToRecord.next(value);
  };

  updateRecordState = (value: string) => {
    if (this.recordStarted.value && !this.recordStopped.value) {
      if (!this.recordPaused.value) {
        this.recordState.next('red');
      } else {
        this.recordState.next('yellow');
      }
    } else {
      this.recordState.next(value);
    }
    this.recordState.next(value);
  };

  updateShowRecordButtons = (value: boolean) => {
    this.showRecordButtons.next(value);
  };

  updateRecordingProgressTime = (value: string) => {
    this.recordingProgressTime.next(value);
    this.updateRecordTimerWidget();
  };

  updateAudioSwitching = (value: boolean) => {
    this.audioSwitching.next(value);
  };

  updateVideoSwitching = (value: boolean) => {
    this.videoSwitching.next(value);
  };

  updateVideoAlreadyOn = (value: boolean) => {
    this.videoAlreadyOn.next(value);
    this.videoActive.next(value);
  };

  updateAudioAlreadyOn = (value: boolean) => {
    this.audioAlreadyOn.next(value);
    this.micActive.next(value);
  };

  updateComponentSizes = (sizes: ComponentSizes) => {
    this.componentSizes.next(sizes);
  };

  updateHasCameraPermission = (value: boolean) => {
    this.hasCameraPermission.next(value);
  };

  updateHasAudioPermission = (value: boolean) => {
    this.hasAudioPermission.next(value);
  };

  updatePanelists = (value: Participant[]) => {
    this.panelists.next(value);
  };

  updatePanelistsFocused = (value: boolean) => {
    this.panelistsFocused.next(value);
  };

  updateMuteOthersMic = (value: boolean) => {
    this.muteOthersMic.next(value);
  };

  updateMuteOthersCamera = (value: boolean) => {
    this.muteOthersCamera.next(value);
  };

  updatePermissionConfig = (value: PermissionConfig) => {
    this.permissionConfig.next(value);
  };

  requestPermissionCamera(): Promise<string> {
    // Implement the request permission logic here
    return Promise.resolve('granted');
  }

  requestPermissionAudio(): Promise<string> {
    // Implement the request permission logic here
    return Promise.resolve('granted');
  }

  updateTransportCreated = (value: boolean) => {
    this.transportCreated.next(value);
  };

  updateLocalTransportCreated = (value: boolean) => {
    this.localTransportCreated.next(value);
  };

  updateTransportCreatedVideo = (value: boolean) => {
    this.transportCreatedVideo.next(value);
  };

  updateTransportCreatedAudio = (value: boolean) => {
    this.transportCreatedAudio.next(value);
  };

  updateTransportCreatedScreen = (value: boolean) => {
    this.transportCreatedScreen.next(value);
  };

  updateProducerTransport = (value: Transport | null) => {
    this.producerTransport.next(value);
  };

  updateLocalProducerTransport = (value: Transport | null) => {
    this.localProducerTransport.next(value);
  };

  updateVideoProducer = (value: Producer | null) => {
    this.videoProducer.next(value);
  };

  updateLocalVideoProducer = (value: Producer | null) => {
    this.localVideoProducer.next(value);
  }

  updateParams = (value: ProducerOptions) => {
    this.params.next(value);
  };

  updateVideoParams = (value: ProducerOptions) => {
    this.videoParams.next(value);
  };

  updateAudioParams = (value: ProducerOptions) => {
    this.audioParams.next(value);
  };

  updateAudioProducer = (value: Producer | null) => {
    this.audioProducer.next(value);
  };

  updateAudioLevel = (value: number) => {
    this.audioLevel.next(value);
  };

  updateLocalAudioProducer = (value: Producer | null) => {
    this.localAudioProducer.next(value);
  };

  updateConsumerTransports = (value: TransportType[]) => {
    this.consumerTransports.next(value);
    this.notifyMediaChanged('consumers');
  };

  updateConsumingTransports = (value: string[]) => {
    this.consumingTransports.next(value);
  };

  updatePolls = (value: Poll[]) => {
    this.polls.next(value);
  };

  updatePoll = (value: Poll | null) => {
    this.poll.next(value);
  };

  updateIsPollModalVisible = (value: boolean) => {
    if (this.handleSidebarModalVisibility('poll', value)) {
      return;
    }

    this.isPollModalVisible.next(value);
  };

  updateCustomImage = (value: string) => {
    this.customImage.next(value);
  };

  updateSelectedImage = (value: string) => {
    this.selectedImage.next(value);
  };

  updateSegmentVideo = (value: MediaStream | null) => {
    this.segmentVideo.next(value);
  };

  updateSelfieSegmentation = (value: SelfieSegmentation | null) => {
    this.selfieSegmentation.next(value);
  };

  updatePauseSegmentation = (value: boolean) => {
    this.pauseSegmentation.next(value);
  };

  updateProcessedStream = (value: MediaStream | null) => {
    this.processedStream.next(value);
  };

  updateKeepBackground = (value: boolean) => {
    this.keepBackground.next(value);
  };

  updateBackgroundHasChanged = (value: boolean) => {
    this.backgroundHasChanged.next(value);
  };

  updateVirtualStream = (value: MediaStream | null) => {
    this.virtualStream.next(value);
  };

  updateMainCanvas = (value: HTMLCanvasElement | null) => {
    this.mainCanvas.next(value);
  };

  updatePrevKeepBackground = (value: boolean) => {
    this.prevKeepBackground.next(value);
  };

  updateAppliedBackground = (value: boolean) => {
    this.appliedBackground.next(value);
  };

  updateIsBackgroundModalVisible = (value: boolean) => {
    this.isBackgroundModalVisible.next(value);
  };

  updateAutoClickBackground = (value: boolean) => {
    this.autoClickBackground.next(value);
  };

  updateBreakoutRooms = (value: BreakoutParticipant[][]) => {
    this.breakoutRooms.next(value);
  };

  updateCurrentRoomIndex = (value: number) => {
    this.currentRoomIndex.next(value);
  };

  updateCanStartBreakout = (value: boolean) => {
    this.canStartBreakout.next(value);
  };

  updateBreakOutRoomStarted = (value: boolean) => {
    this.breakOutRoomStarted.next(value);
  };

  updateBreakOutRoomEnded = (value: boolean) => {
    this.breakOutRoomEnded.next(value);
  };

  updateHostNewRoom = (value: number) => {
    this.hostNewRoom.next(value);
  };

  updateLimitedBreakRoom = (value: BreakoutParticipant[]) => {
    this.limitedBreakRoom.next(value);
  };

  updateMainRoomsLength = (value: number) => {
    this.mainRoomsLength.next(value);
  };

  updateMemberRoom = (value: number) => {
    this.memberRoom.next(value);
  };

  updateIsBreakoutRoomsModalVisible = (value: boolean) => {
    if (this.handleSidebarModalVisibility('breakoutRooms', value)) {
      return;
    }

    this.isBreakoutRoomsModalVisible.next(value);
  };

  updateWhiteboardUsers = (value: WhiteboardUser[]) => {
    this.whiteboardUsers.next(value);
  };

  updateCurrentWhiteboardIndex = (value: number) => {
    this.currentWhiteboardIndex.next(value);
  };

  updateCanStartWhiteboard = (value: boolean) => {
    this.canStartWhiteboard.next(value);
  };

  updateWhiteboardStarted = (value: boolean) => {
    this.whiteboardStarted.next(value);
  };

  updateWhiteboardEnded = (value: boolean) => {
    this.whiteboardEnded.next(value);
  };

  updateWhiteboardLimit = (value: number) => {
    this.whiteboardLimit.next(value);
  };

  updateIsWhiteboardModalVisible = (value: boolean) => {
    this.isWhiteboardModalVisible.next(value);
  };

  updateIsConfigureWhiteboardModalVisible = (value: boolean) => {
    if (this.handleSidebarModalVisibility('configureWhiteboard', value)) {
      return;
    }

    this.isConfigureWhiteboardModalVisible.next(value);
  };

  updateShapes = (value: Shape[]) => {
    this.shapes.next(value);
  };

  updateUseImageBackground = (value: boolean) => {
    this.useImageBackground.next(value);
  };

  updateRedoStack = (value: Shape[]) => {
    this.redoStack.next(value);
  };

  updateUndoStack = (value: string[]) => {
    this.undoStack.next(value);
  };

  updateCanvasStream = (value: MediaStream | null) => {
    this.canvasStream.next(value);
  };

  updateCanvasWhiteboard = (value: HTMLCanvasElement | null) => {
    this.canvasWhiteboard.next(value);
  };

  updateCanvasScreenboard = (value: HTMLCanvasElement | null) => {
    this.canvasScreenboard.next(value);
  };

  updateProcessedScreenStream = (value: MediaStream | null) => {
    this.processedScreenStream.next(value);
  };

  updateAnnotateScreenStream = (value: boolean) => {
    this.annotateScreenStream.next(value);
  };

  updateMainScreenCanvas = (value: HTMLCanvasElement | null) => {
    this.mainScreenCanvas.next(value);
  };

  updateIsScreenboardModalVisible = (value: boolean) => {
    this.isScreenboardModalVisible.next(value);
  };

  checkOrientation = () => {
    const isPortrait = window.matchMedia('(orientation: portrait)').matches;
    return isPortrait ? 'portrait' : 'landscape';
  };

  showAlert = ({
    message,
    type,
    duration = 3000,
    position,
  }: {
    message: string;
    type: 'success' | 'danger' | 'info' | 'warning';
    duration?: number;
    position?: 'top' | 'bottom' | 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'center';
  }) => {
    // Alerts are the SDK's only signal for a refused or failed control, so a
    // headless consumer ([returnUI]="false") must receive them deterministically.
    // Subject updates alone never publish; the fields are passed explicitly
    // here because the assignments below have not run yet.
    try {
      if (this.sourceParameters !== null && this.updateSourceParameters) {
        this.publishSourceParameters({
          ...this.getAllParams(),
          ...this.mediaSFUFunctions(),
          alertMessage: message,
          alertType: type,
          alertVisible: true,
        });
      }
    } catch {
      // Publishing must never block the alert itself.
    }
    const effectivePosition = position ?? (type === 'danger' || type === 'warning' ? 'center' : 'top');

    this.updateAlertMessage(message);
    this.updateAlertType(type);
    this.updateAlertPosition(effectivePosition);
    this.updateAlertDuration(duration);
    this.updateAlertVisible(true);
  };

  getAllParams() {
    return {
      // Renderer-only handle. TemplateRef retains this engine's declaration
      // context, so an external outlet does not create another room engine.
      renderModernMediasfuUITemplate: this.standardUiTemplate,
      localUIMode: this.localUIMode.value, // Local UI mode

      // Room Details
      roomName: this.roomName.value,
      member: this.member.value,
      adminPasscode: this.adminPasscode.value,
      youAreCoHost: this.youAreCoHost.value,
      youAreHost: this.youAreHost.value,
      islevel: this.islevel.value,
      confirmedToRecord: this.confirmedToRecord.value,
      meetingDisplayType: this.meetingDisplayType.value,
      meetingVideoOptimized: this.meetingVideoOptimized.value,
      eventType: this.eventType.value,
      participants: this.participants.value,
      filteredParticipants: this.filteredParticipants.value,
      participantsCounter: this.participantsCounter.value,
      participantsFilter: this.participantsFilter.value,

      // More room details - media
      consume_sockets: this.consume_sockets.value,
      rtpCapabilities: this.rtpCapabilities.value,
      roomRecvIPs: this.roomRecvIPs.value,
      meetingRoomParams: this.meetingRoomParams.value,
      itemPageLimit: this.itemPageLimit.value,
      audioOnlyRoom: this.audioOnlyRoom.value,
      addForBasic: this.addForBasic.value,
      screenPageLimit: this.screenPageLimit.value,
      shareScreenStarted: this.shareScreenStarted.value,
      shared: this.shared.value,
      targetOrientation: this.targetOrientation.value,
      targetResolution: this.targetResolution.value,
      targetResolutionHost: this.targetResolutionHost.value,
      vidCons: this.vidCons.value,
      frameRate: this.frameRate.value,
      hParams: this.hParams.value,
      vParams: this.vParams.value,
      screenParams: this.screenParams.value,
      aParams: this.aParams.value,

      // More room details - recording
      recordingAudioPausesLimit: this.recordingAudioPausesLimit.value,
      recordingAudioPausesCount: this.recordingAudioPausesCount.value,
      recordingAudioSupport: this.recordingAudioSupport.value,
      recordingAudioPeopleLimit: this.recordingAudioPeopleLimit.value,
      recordingAudioParticipantsTimeLimit: this.recordingAudioParticipantsTimeLimit.value,
      recordingVideoPausesCount: this.recordingVideoPausesCount.value,
      recordingVideoPausesLimit: this.recordingVideoPausesLimit.value,
      recordingVideoSupport: this.recordingVideoSupport.value,
      recordingVideoPeopleLimit: this.recordingVideoPeopleLimit.value,
      recordingVideoParticipantsTimeLimit: this.recordingVideoParticipantsTimeLimit.value,
      recordingAllParticipantsSupport: this.recordingAllParticipantsSupport.value,
      recordingVideoParticipantsSupport: this.recordingVideoParticipantsSupport.value,
      recordingAllParticipantsFullRoomSupport: this.recordingAllParticipantsFullRoomSupport.value,
      recordingVideoParticipantsFullRoomSupport:
        this.recordingVideoParticipantsFullRoomSupport.value,
      recordingPreferredOrientation: this.recordingPreferredOrientation.value,
      recordingSupportForOtherOrientation: this.recordingSupportForOtherOrientation.value,
      recordingMultiFormatsSupport: this.recordingMultiFormatsSupport.value,
      screenAudioProducer: this.screenAudioProducer.value,
      supportsScreenAudio: this.supportsScreenAudio.value,
      screenAudioEnabled: this.screenAudioEnabled.value,
      screenAudioMode: this.screenAudioMode.value,

      userRecordingParams: this.userRecordingParams.value,
      canRecord: this.canRecord.value,
      startReport: this.startReport.value,
      endReport: this.endReport.value,
      recordStartTime: this.recordStartTime.value,
      recordElapsedTime: this.recordElapsedTime.value,
      isTimerRunning: this.isTimerRunning.value,
      canPauseResume: this.canPauseResume.value,
      recordChangeSeconds: this.recordChangeSeconds.value,
      pauseLimit: this.pauseLimit.value,
      pauseRecordCount: this.pauseRecordCount.value,
      canLaunchRecord: this.canLaunchRecord.value,
      stopLaunchRecord: this.stopLaunchRecord.value,

      participantsAll: this.participantsAll.value,

      firstAll: this.firstAll.value,
      updateMainWindow: this.updateMainWindow.value,
      first_round: this.first_round.value,
      landScaped: this.landScaped.value,
      lock_screen: this.lock_screen.value,
      screenId: this.screenId.value,
      allVideoStreams: this.allVideoStreams.value,
      newLimitedStreams: this.newLimitedStreams.value,
      newLimitedStreamsIDs: this.newLimitedStreamsIDs.value,
      activeSounds: this.activeSounds.value,
      screenShareIDStream: this.screenShareIDStream.value,
      screenShareNameStream: this.screenShareNameStream.value,
      adminIDStream: this.adminIDStream.value,
      adminNameStream: this.adminNameStream.value,
      youYouStream: this.youYouStream.value,
      youYouStreamIDs: this.youYouStreamIDs.value,
      localStream: this.localStream.value,
      recordStarted: this.recordStarted.value,
      recordResumed: this.recordResumed.value,
      recordPaused: this.recordPaused.value,
      recordStopped: this.recordStopped.value,
      adminRestrictSetting: this.adminRestrictSetting.value,
      videoRequestState: this.videoRequestState.value,
      videoRequestTime: this.videoRequestTime.value,
      videoAction: this.videoAction.value,
      localStreamVideo: this.localStreamVideo.value,
      userDefaultVideoInputDevice: this.userDefaultVideoInputDevice.value,
      currentFacingMode: this.currentFacingMode.value,
      prevFacingMode: this.prevFacingMode.value,
      defVideoID: this.defVideoID.value,
      allowed: this.allowed.value,
      dispActiveNames: this.dispActiveNames.value,
      p_dispActiveNames: this.p_dispActiveNames.value,
      activeNames: this.activeNames.value,
      prevActiveNames: this.prevActiveNames.value,
      p_activeNames: this.p_activeNames.value,
      membersReceived: this.membersReceived.value,
      deferScreenReceived: this.deferScreenReceived.value,
      hostFirstSwitch: this.hostFirstSwitch.value,
      micAction: this.micAction.value,
      screenAction: this.screenAction.value,
      chatAction: this.chatAction.value,
      audioRequestState: this.audioRequestState.value,
      screenRequestState: this.screenRequestState.value,
      chatRequestState: this.chatRequestState.value,
      audioRequestTime: this.audioRequestTime.value,
      screenRequestTime: this.screenRequestTime.value,
      chatRequestTime: this.chatRequestTime.value,
      updateRequestIntervalSeconds: this.updateRequestIntervalSeconds.value,
      oldSoundIds: this.oldSoundIds.value,
      hostLabel: this.hostLabel.value,
      mainScreenFilled: this.mainScreenFilled.value,
      localStreamScreen: this.localStreamScreen.value,
      screenAlreadyOn: this.screenAlreadyOn.value,
      chatAlreadyOn: this.chatAlreadyOn.value,
      redirectURL: this.redirectURL.value,
      oldAllStreams: this.oldAllStreams.value,
      adminVidID: this.adminVidID.value,
      streamNames: this.streamNames.value,
      non_alVideoStreams: this.non_alVideoStreams.value,
      sortAudioLoudness: this.sortAudioLoudness.value,
      audioDecibels: this.audioDecibels.value,
      mixed_alVideoStreams: this.mixed_alVideoStreams.value,
      non_alVideoStreams_muted: this.non_alVideoStreams_muted.value,
      paginatedStreams: this.paginatedStreams.value,
      localStreamAudio: this.localStreamAudio.value,
      defAudioID: this.defAudioID.value,
      userDefaultAudioInputDevice: this.userDefaultAudioInputDevice.value,
      userDefaultAudioOutputDevice: this.userDefaultAudioOutputDevice.value,
      prevAudioInputDevice: this.prevAudioInputDevice.value,
      prevVideoInputDevice: this.prevVideoInputDevice.value,
      audioPaused: this.audioPaused.value,
      mainScreenPerson: this.mainScreenPerson.value,
      adminOnMainScreen: this.adminOnMainScreen.value,
      screenStates: this.screenStates.value,
      prevScreenStates: this.prevScreenStates.value,
      updateDateState: this.updateDateState.value,
      lastUpdate: this.lastUpdate.value,
      nForReadjustRecord: this.nForReadjustRecord.value,
      fixedPageLimit: this.fixedPageLimit.value,
      removeAltGrid: this.removeAltGrid.value,
      nForReadjust: this.nForReadjust.value,
      lastReorderTime: this.lastReorderTime.value,
      reorderInterval: this.reorderInterval.value,
      fastReorderInterval: this.fastReorderInterval.value,
      audStreamNames: this.audStreamNames.value,
      currentUserPage: this.currentUserPage.value,
      mainHeightWidth: this.mainHeightWidth.value,
      prevMainHeightWidth: this.prevMainHeightWidth.value,
      prevDoPaginate: this.prevDoPaginate.value,
      doPaginate: this.doPaginate.value,
      shareEnded: this.shareEnded.value,
      lStreams: this.lStreams.value,
      chatRefStreams: this.chatRefStreams.value,
      controlHeight: this.controlHeight.value,
      isWideScreen: this.isWideScreen.value,
      isMediumScreen: this.isMediumScreen.value,
      isSmallScreen: this.isSmallScreen.value,
      addGrid: this.addGrid.value,
      addAltGrid: this.addAltGrid.value,
      gridRows: this.gridRows.value,
      gridCols: this.gridCols.value,
      altGridRows: this.altGridRows.value,
      altGridCols: this.altGridCols.value,
      numberPages: this.numberPages.value,
      currentStreams: this.currentStreams.value,
      showMiniView: this.showMiniView.value,
      nStream: this.nStream.value,
      defer_receive: this.defer_receive.value,
      allAudioStreams: this.allAudioStreams.value,
      screenProducer: this.screenProducer.value,
      remoteScreenStream: this.remoteScreenStream.value,
      gotAllVids: this.gotAllVids.value,
      paginationHeightWidth: this.paginationHeightWidth.value,
      paginationDirection: this.paginationDirection.value,
      gridSizes: this.gridSizes.value,
      screenForceFullDisplay: this.screenForceFullDisplay.value,
      mainGridStream: this.mainGridStream.value,
      otherGridStreams: this.otherGridStreams.value,
      audioOnlyStreams: this.audioOnlyStreams.value,
      videoInputs: this.videoInputs.value,
      audioInputs: this.audioInputs.value,
      meetingProgressTime: this.meetingProgressTime.value,
      meetingElapsedTime: this.meetingElapsedTime.value,

      ref_participants: this.ref_participants.value,

      messages: this.messages.value,
      startDirectMessage: this.startDirectMessage.value,
      directMessageDetails: this.directMessageDetails.value,
      coHost: this.coHost.value,
      coHostResponsibility: this.coHostResponsibility.value,

      // Event settings
      audioSetting: this.audioSetting.value,
      videoSetting: this.videoSetting.value,
      screenshareSetting: this.screenshareSetting.value,
      chatSetting: this.chatSetting.value,

      // Translation settings
      translationSupported: this.translationSupported.value,
      translationConfig: this.translationConfig.value,
      mySpokenLanguage: this.mySpokenLanguage.value,
      mySpokenLanguageEnabled: this.mySpokenLanguageEnabled.value,
      myDefaultOutputLanguage: this.myDefaultOutputLanguage.value,
      myDefaultListenLanguage: this.myDefaultListenLanguage.value,
      listenPreferences: this.listenPreferences.value,
      translationSubscriptions: new Map(
        Array.from(this.listenPreferences.value.entries())
          .filter(([, language]) => typeof language === 'string' && language.length > 0)
          .map(([speakerId, language]) => [
            `${speakerId}_${language.toLowerCase()}`,
            { speakerId, language: language.toLowerCase() },
          ]),
      ),
      listenerTranslationPreferences: {
        perSpeaker: new Map(
          Array.from(this.listenPreferences.value.entries())
            .filter(([, language]) => typeof language === 'string' && language.length > 0)
            .map(([speakerId, language]) => [
              speakerId,
              { speakerId, language, wantOriginal: false },
            ]),
        ),
        globalLanguage: this.myDefaultListenLanguage.value,
      },
      translationProducerMap: this.translationProducerMap.value,
      activeTranslationProducerIds: this.activeTranslationProducerIds,
      availableTranslationChannels: this.availableTranslationChannels.value,
      speakerTranslationStates: this.speakerTranslationStates.value,
      canUsePersonalTranslation: this.canUsePersonalTranslation,
      personalTranslationUsername: this.personalTranslationUsername,

      // Display settings
      autoWave: this.autoWave.value,
      forceFullDisplay: this.forceFullDisplay.value,
      showSubtitlesOnCards: this.getShowSubtitlesOnCardsState(),
      prevForceFullDisplay: this.prevForceFullDisplay.value,
      prevMeetingDisplayType: this.prevMeetingDisplayType.value,

      // Waiting room
      waitingRoomFilter: this.waitingRoomFilter.value,
      waitingRoomList: this.waitingRoomList.value,
      waitingRoomCounter: this.waitingRoomCounter.value,
      filteredWaitingRoomList: this.filteredWaitingRoomList.value,

      // Requests
      requestFilter: this.requestFilter.value,
      requestList: this.requestList.value,
      requestCounter: this.requestCounter.value,
      filteredRequestList: this.filteredRequestList.value,

      // Total requests and waiting room
      totalReqWait: this.totalReqWait.value,

      // Alerts
      alertVisible: this.alertVisible.value,
      alertMessage: this.alertMessage.value,
      alertType: this.alertType.value,
      alertPosition: this.alertPosition.value,
      alertDuration: this.alertDuration.value,

      // Progress Timer
      progressTimerVisible: this.progressTimerVisible.value,
      progressTimerValue: this.progressTimerValue.value,

      // Menu modals
      isMenuModalVisible: this.isMenuModalVisible.value,
      isRecordingModalVisible: this.isRecordingModalVisible.value,
      isSettingsModalVisible: this.isSettingsModalVisible.value,
      isTranslationSettingsModalVisible: this.isTranslationSettingsModalVisible.value,
      isRequestsModalVisible: this.isRequestsModalVisible.value,
      isWaitingModalVisible: this.isWaitingModalVisible.value,
      isCoHostModalVisible: this.isCoHostModalVisible.value,
      isMediaSettingsModalVisible: this.isMediaSettingsModalVisible.value,
      isDisplaySettingsModalVisible: this.isDisplaySettingsModalVisible.value,

      // Other Modals
      isParticipantsModalVisible: this.isParticipantsModalVisible.value,
      isMessagesModalVisible: this.isMessagesModalVisible.value,
      isConfirmExitModalVisible: this.isConfirmExitModalVisible.value,
      isConfirmHereModalVisible: this.isConfirmHereModalVisible.value,
      isLoadingModalVisible: this.isLoadingModalVisible.value,

      // Recording Options
      recordingMediaOptions: this.recordingMediaOptions.value,
      recordingAudioOptions: this.recordingAudioOptions.value,
      recordingVideoOptions: this.recordingVideoOptions.value,
      recordingVideoType: this.recordingVideoType.value,
      recordingVideoOptimized: this.recordingVideoOptimized.value,
      recordingDisplayType: this.recordingDisplayType.value,
      recordingAddHLS: this.recordingAddHLS.value,
      recordingAddText: this.recordingAddText.value,
      recordingCustomText: this.recordingCustomText.value,
      recordingCustomTextPosition: this.recordingCustomTextPosition.value,
      recordingCustomTextColor: this.recordingCustomTextColor.value,
      recordingNameTags: this.recordingNameTags.value,
      recordingBackgroundColor: this.recordingBackgroundColor.value,
      recordingNameTagsColor: this.recordingNameTagsColor.value,
      recordingOrientationVideo: this.recordingOrientationVideo.value,
      clearedToResume: this.clearedToResume.value,
      clearedToRecord: this.clearedToRecord.value,
      recordState: this.recordState.value,
      showRecordButtons: this.showRecordButtons.value,
      recordingProgressTime: this.recordingProgressTime.value,
      audioSwitching: this.audioSwitching.value,
      videoSwitching: this.videoSwitching.value,

      // Media states
      videoAlreadyOn: this.videoAlreadyOn.value,
      audioAlreadyOn: this.audioAlreadyOn.value,
      componentSizes: this.componentSizes.value,

      // Permissions
      hasCameraPermission: this.hasCameraPermission.value,
      hasAudioPermission: this.hasAudioPermission.value,
      panelists: this.panelists.value,
      panelistsFocused: this.panelistsFocused.value,
      muteOthersMic: this.muteOthersMic.value,
      muteOthersCamera: this.muteOthersCamera.value,
      permissionConfig: this.permissionConfig.value,

      // Transports
      transportCreated: this.transportCreated.value,
      localTransportCreated: this.localTransportCreated.value,
      transportCreatedVideo: this.transportCreatedVideo.value,
      transportCreatedAudio: this.transportCreatedAudio.value,
      transportCreatedScreen: this.transportCreatedScreen.value,
      producerTransport: this.producerTransport.value,
      localProducerTransport: this.localProducerTransport.value,
      videoProducer: this.videoProducer.value,
      localVideoProducer: this.localVideoProducer.value,
      params: this.params.value,
      videoParams: this.videoParams.value,
      audioParams: this.audioParams.value,
      audioProducer: this.audioProducer.value,
      audioLevel: this.audioLevel.value,
      localAudioProducer: this.localAudioProducer.value,
      consumerTransports: this.consumerTransports.value,
      consumingTransports: this.consumingTransports.value,

      // Polls
      polls: this.polls.value,
      poll: this.poll.value,
      isPollModalVisible: this.isPollModalVisible.value,

      // Background
      customImage: this.customImage.value,
      selectedImage: this.selectedImage.value,
      segmentVideo: this.segmentVideo.value,
      selfieSegmentation: this.selfieSegmentation.value,
      pauseSegmentation: this.pauseSegmentation.value,
      processedStream: this.processedStream.value,
      keepBackground: this.keepBackground.value,
      backgroundHasChanged: this.backgroundHasChanged.value,
      virtualStream: this.virtualStream.value,
      mainCanvas: this.mainCanvas.value,
      prevKeepBackground: this.prevKeepBackground.value,
      appliedBackground: this.appliedBackground.value,
      isBackgroundModalVisible: this.isBackgroundModalVisible.value,
      autoClickBackground: this.autoClickBackground.value,

      // Breakout rooms
      breakoutRooms: this.breakoutRooms.value,
      currentRoomIndex: this.currentRoomIndex.value,
      canStartBreakout: this.canStartBreakout.value,
      breakOutRoomStarted: this.breakOutRoomStarted.value,
      breakOutRoomEnded: this.breakOutRoomEnded.value,
      hostNewRoom: this.hostNewRoom.value,
      limitedBreakRoom: this.limitedBreakRoom.value,
      mainRoomsLength: this.mainRoomsLength.value,
      memberRoom: this.memberRoom.value,
      isBreakoutRoomsModalVisible: this.isBreakoutRoomsModalVisible.value,

      // Whiteboard
      whiteboardUsers: this.whiteboardUsers.value,
      currentWhiteboardIndex: this.currentWhiteboardIndex.value,
      canStartWhiteboard: this.canStartWhiteboard.value,
      whiteboardStarted: this.whiteboardStarted.value,
      whiteboardEnded: this.whiteboardEnded.value,
      whiteboardLimit: this.whiteboardLimit.value,
      isWhiteboardModalVisible: this.isWhiteboardModalVisible.value,
      isConfigureWhiteboardModalVisible: this.isConfigureWhiteboardModalVisible.value,
      shapes: this.shapes.value,
      useImageBackground: this.useImageBackground.value,
      redoStack: this.redoStack.value,
      undoStack: this.undoStack.value,
      canvasStream: this.canvasStream.value,
      canvasWhiteboard: this.canvasWhiteboard.value,

      // Screenboard
      canvasScreenboard: this.canvasScreenboard.value,
      processedScreenStream: this.processedScreenStream.value,
      annotateScreenStream: this.annotateScreenStream.value,
      mainScreenCanvas: this.mainScreenCanvas.value,
      isScreenboardModalVisible: this.isScreenboardModalVisible.value,

      validated: this.validated.value,
      device: this.device.value,
      socket: this.socket.value,
      localSocket: this.localSocket!.value,
      checkMediaPermission: false,
      onWeb: true,

      // Update functions
      updateRoomName: this.updateRoomName.bind(this),
      updateMember: this.updateMember.bind(this),
      updateAdminPasscode: this.updateAdminPasscode.bind(this),
      updateYouAreCoHost: this.updateYouAreCoHost.bind(this),
      updateYouAreHost: this.updateYouAreHost.bind(this),
      updateIslevel: this.updateIslevel.bind(this),
      updateCoHost: this.updateCoHost.bind(this),
      updateCoHostResponsibility: this.updateCoHostResponsibility.bind(this),
      updateConfirmedToRecord: this.updateConfirmedToRecord.bind(this),
      updateMeetingDisplayType: this.updateMeetingDisplayType.bind(this),
      updateMeetingVideoOptimized: this.updateMeetingVideoOptimized.bind(this),
      updateEventType: this.updateEventType.bind(this),
      updateParticipants: this.updateParticipants.bind(this),
      updateParticipantsCounter: this.updateParticipantsCounter.bind(this),
      updateParticipantsFilter: this.updateParticipantsFilter.bind(this),

      // More update functions for media details
      updateConsume_sockets: this.updateConsume_sockets.bind(this),
      updateRtpCapabilities: this.updateRtpCapabilities.bind(this),
      updateRoomRecvIPs: this.updateRoomRecvIPs.bind(this),
      updateMeetingRoomParams: this.updateMeetingRoomParams.bind(this),
      updateItemPageLimit: this.updateItemPageLimit.bind(this),
      updateAudioOnlyRoom: this.updateAudioOnlyRoom.bind(this),
      updateAddForBasic: this.updateAddForBasic.bind(this),
      updateScreenPageLimit: this.updateScreenPageLimit.bind(this),
      updateShareScreenStarted: this.updateShareScreenStarted.bind(this),
      updateShared: this.updateShared.bind(this),
      updateTargetOrientation: this.updateTargetOrientation.bind(this),
      updateTargetResolution: this.updateTargetResolution.bind(this),
      updateTargetResolutionHost: this.updateTargetResolutionHost.bind(this),
      updateVidCons: this.updateVidCons.bind(this),
      updateFrameRate: this.updateFrameRate.bind(this),
      updateHParams: this.updateHParams.bind(this),
      updateVParams: this.updateVParams.bind(this),
      updateScreenParams: this.updateScreenParams.bind(this),
      updateAParams: this.updateAParams.bind(this),

      // More update functions for recording details
      updateRecordingAudioPausesLimit: this.updateRecordingAudioPausesLimit.bind(this),
      updateRecordingAudioPausesCount: this.updateRecordingAudioPausesCount.bind(this),
      updateRecordingAudioSupport: this.updateRecordingAudioSupport.bind(this),
      updateRecordingAudioPeopleLimit: this.updateRecordingAudioPeopleLimit.bind(this),
      updateRecordingAudioParticipantsTimeLimit:
        this.updateRecordingAudioParticipantsTimeLimit.bind(this),
      updateRecordingVideoPausesCount: this.updateRecordingVideoPausesCount.bind(this),
      updateRecordingVideoPausesLimit: this.updateRecordingVideoPausesLimit.bind(this),
      updateRecordingVideoSupport: this.updateRecordingVideoSupport.bind(this),
      updateRecordingVideoPeopleLimit: this.updateRecordingVideoPeopleLimit.bind(this),
      updateRecordingVideoParticipantsTimeLimit:
        this.updateRecordingVideoParticipantsTimeLimit.bind(this),
      updateRecordingAllParticipantsSupport: this.updateRecordingAllParticipantsSupport.bind(this),
      updateRecordingVideoParticipantsSupport:
        this.updateRecordingVideoParticipantsSupport.bind(this),
      updateRecordingAllParticipantsFullRoomSupport:
        this.updateRecordingAllParticipantsFullRoomSupport.bind(this),
      updateRecordingVideoParticipantsFullRoomSupport:
        this.updateRecordingVideoParticipantsFullRoomSupport.bind(this),
      updateRecordingPreferredOrientation: this.updateRecordingPreferredOrientation.bind(this),
      updateRecordingSupportForOtherOrientation:
        this.updateRecordingSupportForOtherOrientation.bind(this),
      updateRecordingMultiFormatsSupport: this.updateRecordingMultiFormatsSupport.bind(this),
      updateScreenAudioProducer: this.updateScreenAudioProducer.bind(this),
      updateSupportsScreenAudio: this.updateSupportsScreenAudio.bind(this),
      updateScreenAudioEnabled: this.updateScreenAudioEnabled.bind(this),
      updateScreenAudioMode: this.updateScreenAudioMode.bind(this),

      updateUserRecordingParams: this.updateUserRecordingParams.bind(this),
      updateCanRecord: this.updateCanRecord.bind(this),
      updateStartReport: this.updateStartReport.bind(this),
      updateEndReport: this.updateEndReport.bind(this),
      updateRecordTimerInterval: this.updateRecordTimerInterval.bind(this),
      updateRecordStartTime: this.updateRecordStartTime.bind(this),
      updateRecordElapsedTime: this.updateRecordElapsedTime.bind(this),
      updateIsTimerRunning: this.updateIsTimerRunning.bind(this),
      updateCanPauseResume: this.updateCanPauseResume.bind(this),
      updateRecordChangeSeconds: this.updateRecordChangeSeconds.bind(this),
      updatePauseLimit: this.updatePauseLimit.bind(this),
      updatePauseRecordCount: this.updatePauseRecordCount.bind(this),
      updateCanLaunchRecord: this.updateCanLaunchRecord.bind(this),
      updateStopLaunchRecord: this.updateStopLaunchRecord.bind(this),

      updateParticipantsAll: this.updateParticipantsAll.bind(this),

      updateFirstAll: this.updateFirstAll.bind(this),
      updateUpdateMainWindow: this.updateUpdateMainWindow.bind(this),
      updateFirst_round: this.updateFirst_round.bind(this),
      updateLandScaped: this.updateLandScaped.bind(this),
      updateLock_screen: this.updateLock_screen.bind(this),
      updateScreenId: this.updateScreenId.bind(this),
      updateAllVideoStreams: this.updateAllVideoStreams.bind(this),
      updateNewLimitedStreams: this.updateNewLimitedStreams.bind(this),
      updateNewLimitedStreamsIDs: this.updateNewLimitedStreamsIDs.bind(this),
      updateActiveSounds: this.updateActiveSounds.bind(this),
      updateScreenShareIDStream: this.updateScreenShareIDStream.bind(this),
      updateScreenShareNameStream: this.updateScreenShareNameStream.bind(this),
      updateAdminIDStream: this.updateAdminIDStream.bind(this),
      updateAdminNameStream: this.updateAdminNameStream.bind(this),
      updateYouYouStream: this.updateYouYouStream.bind(this),
      updateYouYouStreamIDs: this.updateYouYouStreamIDs.bind(this),
      updateLocalStream: this.updateLocalStream.bind(this),
      updateRecordStarted: this.updateRecordStarted.bind(this),
      updateRecordResumed: this.updateRecordResumed.bind(this),
      updateRecordPaused: this.updateRecordPaused.bind(this),
      updateRecordStopped: this.updateRecordStopped.bind(this),
      updateAdminRestrictSetting: this.updateAdminRestrictSetting.bind(this),
      updateVideoRequestState: this.updateVideoRequestState.bind(this),
      updateVideoRequestTime: this.updateVideoRequestTime.bind(this),
      updateVideoAction: this.updateVideoAction.bind(this),
      updateLocalStreamVideo: this.updateLocalStreamVideo.bind(this),
      updateUserDefaultVideoInputDevice: this.updateUserDefaultVideoInputDevice.bind(this),
      updateCurrentFacingMode: this.updateCurrentFacingMode.bind(this),
      updatePrevFacingMode: this.updatePrevFacingMode.bind(this),
      updateDefVideoID: this.updateDefVideoID.bind(this),
      updateAllowed: this.updateAllowed.bind(this),
      updateDispActiveNames: this.updateDispActiveNames.bind(this),
      updateP_dispActiveNames: this.updateP_dispActiveNames.bind(this),
      updateActiveNames: this.updateActiveNames.bind(this),
      updatePrevActiveNames: this.updatePrevActiveNames.bind(this),
      updateP_activeNames: this.updateP_activeNames.bind(this),
      updateMembersReceived: this.updateMembersReceived.bind(this),
      updateDeferScreenReceived: this.updateDeferScreenReceived.bind(this),
      updateHostFirstSwitch: this.updateHostFirstSwitch.bind(this),
      updateMicAction: this.updateMicAction.bind(this),
      updateScreenAction: this.updateScreenAction.bind(this),
      updateChatAction: this.updateChatAction.bind(this),
      updateAudioRequestState: this.updateAudioRequestState.bind(this),
      updateScreenRequestState: this.updateScreenRequestState.bind(this),
      updateChatRequestState: this.updateChatRequestState.bind(this),
      updateAudioRequestTime: this.updateAudioRequestTime.bind(this),
      updateScreenRequestTime: this.updateScreenRequestTime.bind(this),
      updateChatRequestTime: this.updateChatRequestTime.bind(this),
      updateOldSoundIds: this.updateOldSoundIds.bind(this),
      updateHostLabel: this.updateHostLabel.bind(this),
      updateMainScreenFilled: this.updateMainScreenFilled.bind(this),
      updateLocalStreamScreen: this.updateLocalStreamScreen.bind(this),
      updateScreenAlreadyOn: this.updateScreenAlreadyOn.bind(this),
      updateChatAlreadyOn: this.updateChatAlreadyOn.bind(this),
      updateRedirectURL: this.updateRedirectURL.bind(this),
      updateOldAllStreams: this.updateOldAllStreams.bind(this),
      updateAdminVidID: this.updateAdminVidID.bind(this),
      updateStreamNames: this.updateStreamNames.bind(this),
      updateNon_alVideoStreams: this.updateNon_alVideoStreams.bind(this),
      updateSortAudioLoudness: this.updateSortAudioLoudness.bind(this),
      updateAudioDecibels: this.updateAudioDecibels.bind(this),
      updateMixed_alVideoStreams: this.updateMixed_alVideoStreams.bind(this),
      updateNon_alVideoStreams_muted: this.updateNon_alVideoStreams_muted.bind(this),
      updatePaginatedStreams: this.updatePaginatedStreams.bind(this),
      updateLocalStreamAudio: this.updateLocalStreamAudio.bind(this),
      updateDefAudioID: this.updateDefAudioID.bind(this),
      updateUserDefaultAudioInputDevice: this.updateUserDefaultAudioInputDevice.bind(this),
      updateUserDefaultAudioOutputDevice: this.updateUserDefaultAudioOutputDevice.bind(this),
      updatePrevAudioInputDevice: this.updatePrevAudioInputDevice.bind(this),
      updatePrevVideoInputDevice: this.updatePrevVideoInputDevice.bind(this),
      updateAudioPaused: this.updateAudioPaused.bind(this),
      updateMainScreenPerson: this.updateMainScreenPerson.bind(this),
      updateAdminOnMainScreen: this.updateAdminOnMainScreen.bind(this),
      updateScreenStates: this.updateScreenStates.bind(this),
      updatePrevScreenStates: this.updatePrevScreenStates.bind(this),
      updateUpdateDateState: this.updateUpdateDateState.bind(this),
      updateLastUpdate: this.updateLastUpdate.bind(this),
      updateNForReadjustRecord: this.updateNForReadjustRecord.bind(this),
      updateFixedPageLimit: this.updateFixedPageLimit.bind(this),
      updateRemoveAltGrid: this.updateRemoveAltGrid.bind(this),
      updateNForReadjust: this.updateNForReadjust.bind(this),
      updateLastReorderTime: this.updateLastReorderTime.bind(this),
      updateAudStreamNames: this.updateAudStreamNames.bind(this),
      updateCurrentUserPage: this.updateCurrentUserPage.bind(this),
      updateMainHeightWidth: this.updateMainHeightWidth.bind(this),
      updatePrevMainHeightWidth: this.updatePrevMainHeightWidth.bind(this),
      updatePrevDoPaginate: this.updatePrevDoPaginate.bind(this),
      updateDoPaginate: this.updateDoPaginate.bind(this),
      updateShareEnded: this.updateShareEnded.bind(this),
      updateLStreams: this.updateLStreams.bind(this),
      updateChatRefStreams: this.updateChatRefStreams.bind(this),
      updateControlHeight: this.updateControlHeight.bind(this),
      updateIsWideScreen: this.updateIsWideScreen.bind(this),
      updateIsMediumScreen: this.updateIsMediumScreen.bind(this),
      updateIsSmallScreen: this.updateIsSmallScreen.bind(this),
      updateAddGrid: this.updateAddGrid.bind(this),
      updateAddAltGrid: this.updateAddAltGrid.bind(this),
      updateGridRows: this.updateGridRows.bind(this),
      updateGridCols: this.updateGridCols.bind(this),
      updateAltGridRows: this.updateAltGridRows.bind(this),
      updateAltGridCols: this.updateAltGridCols.bind(this),
      updateNumberPages: this.updateNumberPages.bind(this),
      updateCurrentStreams: this.updateCurrentStreams.bind(this),
      updateShowMiniView: this.updateShowMiniView.bind(this),
      updateNStream: this.updateNStream.bind(this),
      updateDefer_receive: this.updateDefer_receive.bind(this),
      updateAllAudioStreams: this.updateAllAudioStreams.bind(this),
      updateRemoteScreenStream: this.updateRemoteScreenStream.bind(this),
      updateScreenProducer: this.updateScreenProducer.bind(this),
      updateGotAllVids: this.updateGotAllVids.bind(this),
      updatePaginationHeightWidth: this.updatePaginationHeightWidth.bind(this),
      updatePaginationDirection: this.updatePaginationDirection.bind(this),
      updateGridSizes: this.updateGridSizes.bind(this),
      updateScreenForceFullDisplay: this.updateScreenForceFullDisplay.bind(this),
      updateMainGridStream: this.updateMainGridStream.bind(this),
      updateOtherGridStreams: this.updateOtherGridStreams.bind(this),
      updateAudioOnlyStreams: this.updateAudioOnlyStreams.bind(this),
      updateVideoInputs: this.updateVideoInputs.bind(this),
      updateAudioInputs: this.updateAudioInputs.bind(this),
      updateMeetingProgressTime: this.updateMeetingProgressTime.bind(this),
      updateMeetingElapsedTime: this.updateMeetingElapsedTime.bind(this),
      updateRef_participants: this.updateRef_participants.bind(this),

      updateMessages: this.updateMessages.bind(this),
      updateStartDirectMessage: this.updateStartDirectMessage.bind(this),
      updateDirectMessageDetails: this.updateDirectMessageDetails.bind(this),
      updateShowMessagesBadge: this.updateShowMessagesBadge.bind(this),

      // Event settings
      updateAudioSetting: this.updateAudioSetting.bind(this),
      updateVideoSetting: this.updateVideoSetting.bind(this),
      updateScreenshareSetting: this.updateScreenshareSetting.bind(this),
      updateChatSetting: this.updateChatSetting.bind(this),

      // Translation settings
      updateTranslationSupported: this.updateTranslationSupported.bind(this),
      updateTranslationConfig: this.updateTranslationConfig.bind(this),
      updateMySpokenLanguage: this.updateMySpokenLanguage.bind(this),
      updateMySpokenLanguageEnabled: this.updateMySpokenLanguageEnabled.bind(this),
      updateMyDefaultOutputLanguage: this.updateMyDefaultOutputLanguage.bind(this),
      updateMyDefaultListenLanguage: this.updateMyDefaultListenLanguage.bind(this),
      updateListenPreferences: this.updateListenPreferences.bind(this),
      updateTranslationProducerMap: this.updateTranslationProducerMap.bind(this),
      updateAvailableTranslationChannels: this.updateAvailableTranslationChannels.bind(this),

      // Display settings
      updateAutoWave: this.updateAutoWave.bind(this),
      updateForceFullDisplay: this.updateForceFullDisplay.bind(this),
      updateShowSubtitlesOnCards: this.updateShowSubtitlesOnCards.bind(this),
      updatePrevForceFullDisplay: this.updatePrevForceFullDisplay.bind(this),
      updatePrevMeetingDisplayType: this.updatePrevMeetingDisplayType.bind(this),

      // Waiting room
      updateWaitingRoomFilter: this.updateWaitingRoomFilter.bind(this),
      updateWaitingRoomList: this.updateWaitingRoomList.bind(this),
      updateWaitingRoomCounter: this.updateWaitingRoomCounter.bind(this),

      // Requests
      updateRequestFilter: this.updateRequestFilter.bind(this),
      updateRequestList: this.updateRequestList.bind(this),
      updateRequestCounter: this.updateRequestCounter.bind(this),

      // Total requests and waiting room
      updateTotalReqWait: this.updateTotalReqWait.bind(this),

      // Menu modals
      updateIsMenuModalVisible: this.updateIsMenuModalVisible.bind(this),
      updateIsRecordingModalVisible: this.updateIsRecordingModalVisible.bind(this),
      updateIsSettingsModalVisible: this.updateIsSettingsModalVisible.bind(this),
      updateIsTranslationSettingsModalVisible:
        this.updateIsTranslationSettingsModalVisible.bind(this),
      updateIsRequestsModalVisible: this.updateIsRequestsModalVisible.bind(this),
      updateIsWaitingModalVisible: this.updateIsWaitingModalVisible.bind(this),
      updateIsCoHostModalVisible: this.updateIsCoHostModalVisible.bind(this),
      updateIsMediaSettingsModalVisible: this.updateIsMediaSettingsModalVisible.bind(this),
      updateIsDisplaySettingsModalVisible: this.updateIsDisplaySettingsModalVisible.bind(this),

      // Other modals
      updateIsParticipantsModalVisible: this.updateIsParticipantsModalVisible.bind(this),
      updateIsMessagesModalVisible: this.updateIsMessagesModalVisible.bind(this),
      updateIsConfirmExitModalVisible: this.updateIsConfirmExitModalVisible.bind(this),
      updateIsConfirmHereModalVisible: this.updateIsConfirmHereModalVisible.bind(this),
      updateIsLoadingModalVisible: this.updateIsLoadingModalVisible.bind(this),

      // Recording Options
      updateRecordingMediaOptions: this.updateRecordingMediaOptions.bind(this),
      updateRecordingAudioOptions: this.updateRecordingAudioOptions.bind(this),
      updateRecordingVideoOptions: this.updateRecordingVideoOptions.bind(this),
      updateRecordingVideoType: this.updateRecordingVideoType.bind(this),
      updateRecordingVideoOptimized: this.updateRecordingVideoOptimized.bind(this),
      updateRecordingDisplayType: this.updateRecordingDisplayType.bind(this),
      updateRecordingAddHLS: this.updateRecordingAddHLS.bind(this),
      updateRecordingAddText: this.updateRecordingAddText.bind(this),
      updateRecordingCustomText: this.updateRecordingCustomText.bind(this),
      updateRecordingCustomTextPosition: this.updateRecordingCustomTextPosition.bind(this),
      updateRecordingCustomTextColor: this.updateRecordingCustomTextColor.bind(this),
      updateRecordingNameTags: this.updateRecordingNameTags.bind(this),
      updateRecordingBackgroundColor: this.updateRecordingBackgroundColor.bind(this),
      updateRecordingNameTagsColor: this.updateRecordingNameTagsColor.bind(this),
      updateRecordingOrientationVideo: this.updateRecordingOrientationVideo.bind(this),
      updateClearedToResume: this.updateClearedToResume.bind(this),
      updateClearedToRecord: this.updateClearedToRecord.bind(this),
      updateRecordState: this.updateRecordState.bind(this),
      updateShowRecordButtons: this.updateShowRecordButtons.bind(this),
      updateRecordingProgressTime: this.updateRecordingProgressTime.bind(this),
      updateAudioSwitching: this.updateAudioSwitching.bind(this),
      updateVideoSwitching: this.updateVideoSwitching.bind(this),

      // Media states
      updateVideoAlreadyOn: this.updateVideoAlreadyOn.bind(this),
      updateAudioAlreadyOn: this.updateAudioAlreadyOn.bind(this),
      updateComponentSizes: this.updateComponentSizes.bind(this),

      // Permissions
      updateHasCameraPermission: this.updateHasCameraPermission.bind(this),
      updateHasAudioPermission: this.updateHasAudioPermission.bind(this),
      updatePanelists: this.updatePanelists.bind(this),
      updatePanelistsFocused: this.updatePanelistsFocused.bind(this),
      updateMuteOthersMic: this.updateMuteOthersMic.bind(this),
      updateMuteOthersCamera: this.updateMuteOthersCamera.bind(this),
      updatePermissionConfig: this.updatePermissionConfig.bind(this),

      // Transports
      updateTransportCreated: this.updateTransportCreated.bind(this),
      updateLocalTransportCreated: this.updateLocalTransportCreated.bind(this),
      updateTransportCreatedVideo: this.updateTransportCreatedVideo.bind(this),
      updateTransportCreatedAudio: this.updateTransportCreatedAudio.bind(this),
      updateTransportCreatedScreen: this.updateTransportCreatedScreen.bind(this),
      updateProducerTransport: this.updateProducerTransport.bind(this),
      updateLocalProducerTransport: this.updateLocalProducerTransport.bind(this),
      updateVideoProducer: this.updateVideoProducer.bind(this),
      updateLocalVideoProducer: this.updateLocalVideoProducer.bind(this),
      updateParams: this.updateParams.bind(this),
      updateVideoParams: this.updateVideoParams.bind(this),
      updateAudioParams: this.updateAudioParams.bind(this),
      updateAudioProducer: this.updateAudioProducer.bind(this),
      updateAudioLevel: this.updateAudioLevel.bind(this),
      updateLocalAudioProducer: this.updateLocalAudioProducer.bind(this),
      updateConsumerTransports: this.updateConsumerTransports.bind(this),
      updateConsumingTransports: this.updateConsumingTransports.bind(this),

      // Polls
      updatePolls: this.updatePolls.bind(this),
      updatePoll: this.updatePoll.bind(this),
      updateIsPollModalVisible: this.updateIsPollModalVisible.bind(this),

      // Background
      updateCustomImage: this.updateCustomImage.bind(this),
      updateSelectedImage: this.updateSelectedImage.bind(this),
      updateSegmentVideo: this.updateSegmentVideo.bind(this),
      updateSelfieSegmentation: this.updateSelfieSegmentation.bind(this),
      updatePauseSegmentation: this.updatePauseSegmentation.bind(this),
      updateProcessedStream: this.updateProcessedStream.bind(this),
      updateKeepBackground: this.updateKeepBackground.bind(this),
      updateBackgroundHasChanged: this.updateBackgroundHasChanged.bind(this),
      updateVirtualStream: this.updateVirtualStream.bind(this),
      updateMainCanvas: this.updateMainCanvas.bind(this),
      updatePrevKeepBackground: this.updatePrevKeepBackground.bind(this),
      updateAppliedBackground: this.updateAppliedBackground.bind(this),
      updateIsBackgroundModalVisible: this.updateIsBackgroundModalVisible.bind(this),
      updateAutoClickBackground: this.updateAutoClickBackground.bind(this),

      // Breakout rooms
      updateBreakoutRooms: this.updateBreakoutRooms.bind(this),
      updateCurrentRoomIndex: this.updateCurrentRoomIndex.bind(this),
      updateCanStartBreakout: this.updateCanStartBreakout.bind(this),
      updateBreakOutRoomStarted: this.updateBreakOutRoomStarted.bind(this),
      updateBreakOutRoomEnded: this.updateBreakOutRoomEnded.bind(this),
      updateHostNewRoom: this.updateHostNewRoom.bind(this),
      updateLimitedBreakRoom: this.updateLimitedBreakRoom.bind(this),
      updateMainRoomsLength: this.updateMainRoomsLength.bind(this),
      updateMemberRoom: this.updateMemberRoom.bind(this),
      updateIsBreakoutRoomsModalVisible: this.updateIsBreakoutRoomsModalVisible.bind(this),

      // Whiteboard
      updateWhiteboardUsers: this.updateWhiteboardUsers.bind(this),
      updateCurrentWhiteboardIndex: this.updateCurrentWhiteboardIndex.bind(this),
      updateCanStartWhiteboard: this.updateCanStartWhiteboard.bind(this),
      updateWhiteboardStarted: this.updateWhiteboardStarted.bind(this),
      updateWhiteboardEnded: this.updateWhiteboardEnded.bind(this),
      updateWhiteboardLimit: this.updateWhiteboardLimit.bind(this),
      updateIsWhiteboardModalVisible: this.updateIsWhiteboardModalVisible.bind(this),
      updateIsConfigureWhiteboardModalVisible:
        this.updateIsConfigureWhiteboardModalVisible.bind(this),
      updateShapes: this.updateShapes.bind(this),
      updateUseImageBackground: this.updateUseImageBackground.bind(this),
      updateRedoStack: this.updateRedoStack.bind(this),
      updateUndoStack: this.updateUndoStack.bind(this),
      updateCanvasStream: this.updateCanvasStream.bind(this),
      updateCanvasWhiteboard: this.updateCanvasWhiteboard.bind(this),

      // Screenboard
      updateCanvasScreenboard: this.updateCanvasScreenboard.bind(this),
      updateProcessedScreenStream: this.updateProcessedScreenStream.bind(this),
      updateAnnotateScreenStream: this.updateAnnotateScreenStream.bind(this),
      updateMainScreenCanvas: this.updateMainScreenCanvas.bind(this),
      updateIsScreenboardModalVisible: this.updateIsScreenboardModalVisible.bind(this),

      // Other functions
      checkOrientation: this.checkOrientation.bind(this),

      updateDevice: this.updateDevice.bind(this),
      updateSocket: this.updateSocket.bind(this),
      updateLocalSocket: this.updateLocalSocket.bind(this),
      updateValidated: this.updateValidated.bind(this),
      isDarkModeValue: this.modernMenuDarkMode.value,
      updateIsDarkMode: this.updateModernThemeDarkMode.bind(this),

      // Custom components
      customVideoCard: this.customVideoCard,
      customAudioCard: this.customAudioCard,
      customMiniCard: this.customMiniCard,

      showAlert: this.showAlert.bind(this),
      getUpdatedAllParams: () => {

        try {
          if (this.sourceParameters !== null) {
            const nextSourceParameters = {
              ...this.getAllParams(),
              ...this.mediaSFUFunctions(),
            };
            this.sourceParameters = nextSourceParameters;
            if (this.updateSourceParameters) {
              this.publishSourceParameters(nextSourceParameters);
            }
          }
        } catch {
          console.log('error updateSourceParameters');
        }

        return {
          ...this.getAllParams(),
          ...this.mediaSFUFunctions(),
        };
      },
    };
  }

  mediaSFUParameters: any = {
    ...this.getAllParams(),
    ...this.mediaSFUFunctions(),
  };

  getUpdatedAllParams = (): any => {
    return {
      ...this.getAllParams(),
      ...this.mediaSFUFunctions(),
    };
  };

  updateButtonState(buttonType: string, value: boolean) {
    this.controlButtons = this.controlButtons.map((button) => {
      if (buttonType === 'micActive' && button.icon === this.faMicrophoneSlash) {
        return { ...button, active: value };
      }
      if (buttonType === 'videoActive' && button.icon === this.faVideoSlash) {
        return { ...button, active: value };
      }
      if (buttonType === 'screenShareActive' && button.icon === this.faDesktop) {
        if (button.alternateIconComponent) {
          const updatedInjector = this.createInjector({
            disabled: !value,
            iconColor: 'currentColor',
          });
          return {
            ...button,
            active: true,
            alternateIconComponent: { ...this.screenShareWidget, injector: updatedInjector },
          }; //always default to true for active
        } else {
          return { ...button, active: true }; //always default to true for active
        }
      }
      if (buttonType === 'endCallActive' && button.icon === this.faPhone) {
        return { ...button, active: value };
      }
      if (buttonType === 'participantsActive' && button.icon === this.faUsers) {
        return { ...button, active: value };
      }
      if (buttonType === 'modernThemeDarkMode' && button.icon === faMoon) {
        return { ...button, active: value };
      }
      if (
        buttonType === 'showMessagesBadge' &&
        button.customName &&
        button.customName === 'Messages'
      ) {
        const updatedInjector = this.createInjector({
          icon: this.faComments,
          badgeValue: value ? '*' : '',
          iconColor: 'currentColor',
          showBadge: value,
        });
        return { ...button, customComponent: { ...this.messageWidget, injector: updatedInjector } };
      }
      if (buttonType === 'showMenuBadge' && button.customName && button.customName === 'Menu') {
        const updatedInjector = this.createInjector({
          icon: this.faBars,
          badgeValue: this.totalReqWait.value,
          iconColor: 'currentColor',
          showBadge: true,
        });
        return { ...button, customComponent: { ...this.menuWidget, injector: updatedInjector } };
      }

      return button;
    });

    this.cdr.detectChanges();
  }

  PrejoinPageComponent: any = {
    component: this.PrejoinPage,
    injector: null,
  };

  updatePrejoinPageComponent = () => {
    const PrejoinComp = {
      component: this.PrejoinPage,
      injector: this.createInjector({
        parameters: {
          showAlert:
            this.showAlert ||
            (() => {
              console.log('showAlert not defined');
            }),
          updateIsLoadingModalVisible: this.updateIsLoadingModalVisible,
          connectSocket: this.socketManager.connectSocket,
          connectLocalSocket: this.socketManager.connectLocalSocket,
          updateSocket: this.updateSocket,
          updateLocalSocket: this.updateLocalSocket,
          updateValidated: this.updateValidated,
          updateApiUserName: this.updateApiUserName,
          updateApiToken: this.updateApiToken,
          updateLink: this.updateLink,
          updateRoomName: this.updateRoomName,
          updateMember: this.updateMember,
        },
        credentials: this.credentials,
        localLink: this.localLink,
        connectMediaSFU: this.connectMediaSFU,
        returnUI: this.hasStandardUI,
        noUIPreJoinOptions: this.noUIPreJoinOptions,
        joinMediaSFURoom: this.joinMediaSFURoom,
        createMediaSFURoom: this.createMediaSFURoom,
      }),
    };

    this.PrejoinPageComponent = { ...PrejoinComp };

    this.cdr.detectChanges();
  };

  /**
   * Initializes function overrides by wrapping original implementations
   * with custom logic if provided in uiOverrides
   */
  initializeFunctionOverrides(): void {
    // Apply consumerResume override
    if (this.uiOverrideResolver.hasOverride('consumerResume')) {
      const originalConsumerResume = this.consumerResume.consumerResume.bind(
        this.consumerResume,
      );
      this.consumerResume.consumerResume = this.uiOverrideResolver.applyFunctionOverride(
        'consumerResume',
        originalConsumerResume,
      );
    }

    // Apply addVideosGrid override
    if (this.uiOverrideResolver.hasOverride('addVideosGrid')) {
      const originalAddVideosGrid = this.addVideosGrid.addVideosGrid.bind(
        this.addVideosGrid,
      );
      this.addVideosGrid.addVideosGrid = this.uiOverrideResolver.applyFunctionOverride(
        'addVideosGrid',
        originalAddVideosGrid,
      );
    }

    // Apply prepopulateUserMedia override
    if (this.uiOverrideResolver.hasOverride('prepopulateUserMedia')) {
      const originalPrepopulateUserMedia = this.prepopulateUserMedia.prepopulateUserMedia.bind(
        this.prepopulateUserMedia,
      );
      this.prepopulateUserMedia.prepopulateUserMedia = this.uiOverrideResolver.applyFunctionOverride(
        'prepopulateUserMedia',
        originalPrepopulateUserMedia,
      );
    }
  }

  ngOnInit() {
    // Field initialisers run before Angular binds @Input()s, so autoWave cannot
    // be defaulted from returnUI where it is declared — it would read undefined.
    // ngOnInit is the first point the input is guaranteed bound.
    this.autoWave.next(this.hasStandardUI);
    this.updateModernThemeDarkMode(this.resolvePreferredTheme());

    // Initialize UI overrides if provided
    if (this.uiOverrides) {
      this.uiOverrideResolver.setOverrides(this.uiOverrides);
    }

    // Apply function overrides
    this.initializeFunctionOverrides();

    if (this.PrejoinPage) {
      this.updatePrejoinPageComponent();
    }

    this.setupResizeListener();
    if (this.validated) {
      this.connectAndAddSocketMethods();
    }

    this.mainHeightWidthSubscription = this.mainHeightWidth.subscribe(() => {
      this.updateMainVideoSize();
    });

    this.recordingSubscription = combineLatest([
      this.recordPaused,
      this.recordStarted,
      this.recordStopped,
      this.recordResumed,
      this.recordingProgressTime,
      this.showRecordButtons,
      this.islevel,
    ]).subscribe(
      ([
        recordPaused,
        recordStarted,
        recordStopped,
        recordResumed,
        recordingProgressTime,
        showRecordButtons,
        islevel,
      ]) => {
        if (
          recordPaused ||
          recordStarted ||
          recordStopped ||
          recordResumed ||
          recordingProgressTime ||
          showRecordButtons ||
          islevel
        ) {
          this.updateRecordButtons();
        }
      },
    );

    this.ScreenboardSubscription = combineLatest([
      this.shared,
      this.componentSizes,
      this.annotateScreenStream,
    ]).subscribe(([shared, componentSizes]) => {
      this.ScreenboardWidget = {
        component: Screenboard,
        inputs: {
          customWidth: componentSizes.mainWidth,
          customHeight: componentSizes.mainHeight,
          parameters: this.mediaSFUParameters,
          showAspect: shared,
        },
      };
    });
    this.validatedSubscription = this.validated.subscribe((validated) => {
      if (validated) {
        this.handleValidated();
      }
    });
    this.islevelSubscription = this.islevel.subscribe((islevel) => {
      if (islevel) {
        this.updateCustomMenuButtons();
        this.updateControlBroadcastButtons();
        this.updateControlChatButtons();
      }
    });
    this.coHostSubscription = combineLatest([this.coHost, this.coHostResponsibility]).subscribe(
      ([coHost, coHostResponsibility]) => {
        if (coHost || coHostResponsibility) {
          this.updateCustomMenuButtons();
          this.updateControlBroadcastButtons();
          this.updateControlChatButtons();
        }
      },
    );

    // Subscribe to changes in BehaviorSubject and update the buttons accordingly
    this.buttonSubscriptions.push(
      this.micActive.subscribe((value) => {
        this.updateButtonState('micActive', value);
        this.updateControlBroadcastButtons();
        this.updateControlChatButtons();
      }),
    );

    this.buttonSubscriptions.push(
      this.videoActive.subscribe((value) => {
        this.updateButtonState('videoActive', value);
        this.updateControlBroadcastButtons();
        this.updateControlChatButtons();
      }),
    );

    this.buttonSubscriptions.push(
      this.screenShareActive.subscribe((value) => {
        this.updateButtonState('screenShareActive', value);
      }),
    );

    this.buttonSubscriptions.push(
      this.showMessagesBadge.subscribe((value) => {
        this.updateButtonState('showMessagesBadge', value);
      }),
    );

    this.buttonSubscriptions.push(
      this.totalReqWait.subscribe(() => {
        this.updateButtonState('showMenuBadge', true);
      }),
    );

    this.buttonSubscriptions.push(
      this.participantsCounter.subscribe((value) => {
        this.updateMenuParticipantsWidget(value);
      }),
    );

    this.mediaSFUParameters = {
      ...this.getAllParams(),
      ...this.mediaSFUFunctions(),
    };

    // The external head needs the declared TemplateRef before validation so it
    // can render this engine's pre-join page. Publication stays deferred and
    // coalesced through the existing source bridge.
    if (this.renderUIExternally && this.sourceParameters !== null) {
      this.publishSourceParameters(this.getCurrentParams());
    }
  }

  ngOnDestroy() {
    this.sourcePublishActive = false;
    this.pendingSourceParameters = null;
    window.removeEventListener('resize', this.handleResize);
    window.removeEventListener('orientationchange', this.handleResize);
    if (this.mainHeightWidthSubscription) {
      this.mainHeightWidthSubscription.unsubscribe();
    }
    if (this.validatedSubscription) {
      this.validatedSubscription.unsubscribe();
    }
    if (this.islevelSubscription) {
      this.islevelSubscription.unsubscribe();
    }
    if (this.coHostSubscription) {
      this.coHostSubscription.unsubscribe();
    }
    if (this.ScreenboardSubscription) {
      this.ScreenboardSubscription.unsubscribe();
    }
    if (this.recordingSubscription) {
      this.recordingSubscription.unsubscribe();
    }
  }

  updateMainVideoSize = async () => {
    if (!this.lock_screen.value && !this.shared.value) {
      this.prepopulateUserMedia.prepopulateUserMedia({
        name: this.hostLabel.value,
        parameters: { ...this.getAllParams(), ...this.mediaSFUFunctions() },
      });
    } else {
      if (!this.first_round.value) {
        this.prepopulateUserMedia.prepopulateUserMedia({
          name: this.hostLabel.value,
          parameters: { ...this.getAllParams(), ...this.mediaSFUFunctions() },
        });
      }
    }
  };

  async connectAndAddSocketMethods() {
    this.mediaSFUParameters = {
      ...this.getAllParams(),
      ...this.mediaSFUFunctions(),
    };
    const socket_ = await this.connect_Socket(this.apiUserName.value, this.apiToken.value);
    if (socket_) {
      this.updateSocket(socket_);
    }
  }

  async handleValidated() {
    this.updateAllVideoStreams([
      { producerId: 'youyou', stream: undefined, id: 'youyou', name: 'youyou' },
    ]);

    this.updateStreamNames([{ id: 'youyou', name: 'youyou', producerId: '' }]);

    if (this.validated.value) {

      try {
        if (!this.localUIMode.value) {
          this.updateIsLoadingModalVisible(true);
          await this.connectAndAddSocketMethods();
        } else {
          this.updateIsLoadingModalVisible(false);
        }
      } catch (error) {
        console.log('error connectAndaAddSocketMethods', error);
      }

      this.startMeetingProgressTimer.startMeetingProgressTimer({
        startTime: Date.now() / 1000,
        parameters: { ...this.getAllParams(), ...this.mediaSFUFunctions() },
      });

      try {
        if (this.sourceParameters !== null) {
          const nextSourceParameters = {
            ...this.getAllParams(),
            ...this.mediaSFUFunctions(),
          };
          this.sourceParameters = nextSourceParameters;
          if (this.updateSourceParameters) {
            this.publishSourceParameters(nextSourceParameters);
          }
        }
      } catch {
        console.log('error updateSourceParameters');
      }

    }
  }

  @HostListener('window:resize')
  @HostListener('window:orientationchange')
  async handleResize() {
    let fraction = 0;

    if (
      window.innerHeight < window.innerWidth &&
      (this.eventType.value == 'webinar' || this.eventType.value == 'conference')
    ) {
      const currentHeight = window.innerHeight;
      fraction = Number((40 / currentHeight).toFixed(3));
      if (fraction != this.controlHeight.value) {
        this.updateControlHeight(Number(fraction));
      }
    } else {
      // Set default control button height for portrait mode or other event types
      const currentHeight = window.innerHeight;
      fraction = Number((40 / currentHeight).toFixed(3));
      fraction = Number(fraction);
      if (fraction != this.controlHeight.value) {
        this.updateControlHeight(Number(fraction));
      }
    }

    const dimensions = this.computeDimensionsMethod({
      containerWidthFraction: this.containerWidthFraction,
      containerHeightFraction: this.containerHeightFraction,
      mainSize: this.mainHeightWidth.value,
      doStack: true,
      defaultFraction:
        this.eventType.value == 'webinar' || this.eventType.value == 'conference'
          ? 1 - fraction
          : 1,
    });

    this.updateComponentSizes(dimensions);

    const orientation = this.checkOrientation();
    if (!this.shouldUseSidebar() && this.activeSidebarContent.value !== 'none') {
      this.closeSidebar();
    }
    if (orientation == 'portrait') {
      if (!this.isWideScreen.value) {
        if (this.shareScreenStarted.value || this.shared.value) {
          this.updateScreenForceFullDisplay(true);
        }
      }
    }

    // Updates the main grid view
    await this.prepopulateUserMedia.prepopulateUserMedia({
      name: this.hostLabel.value,
      parameters: { ...this.getAllParams(), ...this.mediaSFUFunctions() },
    });
    // Updates the mini grid view
    await this.onScreenChanges.onScreenChanges({
      changed: true,
      parameters: { ...this.getAllParams(), ...this.mediaSFUFunctions() },
    });
  }

  async disconnectAllSockets(consume_sockets: ConsumeSocket[]): Promise<void> {
    for (const socket of consume_sockets) {
      try {
        const ip = Object.keys(socket)[0];
        await socket[ip].disconnect();
      } catch (error) {
        console.log(`Error disconnecting socket with IP: ${Object.keys(socket)[0]}`, error);
      }
    }
  }

  async closeAndReset() {
    //close and clean up all sockets, modals,... and reset all states to initial values

    this.updateIsMessagesModalVisible(false);
    this.updateIsParticipantsModalVisible(false);
    this.updateIsWaitingModalVisible(false);
    this.updateIsRequestsModalVisible(false);
    this.updateIsCoHostModalVisible(false);
    this.updateIsSettingsModalVisible(false);
    this.updateIsDisplaySettingsModalVisible(false);
    this.updateIsMediaSettingsModalVisible(false);
    this.updateIsMenuModalVisible(false);
    this.closeSidebar();
    this.updateIsShareEventModalVisible(false);
    this.updateIsConfirmExitModalVisible(false);
    await this.disconnectAllSockets(this.consume_sockets.value);
    await this.updateStatesToInitialValues();
    this.updateMeetingProgressTime('00:00:00');
    this.updateMeetingElapsedTime(0);
    this.updateRecordingProgressTime('00:00:00');
    this.updateRecordElapsedTime(0);
    this.updateShowRecordButtons(false);

    this.updateIsConfigureWhiteboardModalVisible(false);
    this.updateIsWhiteboardModalVisible(false);
    this.updateIsMenuModalVisible(false);
    this.updateIsRecordingModalVisible(false);
    this.updateIsPollModalVisible(false);
    this.updateIsBreakoutRoomsModalVisible(false);
    this.updateIsBackgroundModalVisible(false);
    this.updateIsLoadingModalVisible(false);
    this.updateIsConfirmHereModalVisible(false);
    this.liveSubtitleService.setLiveSubtitles(new Map());
    this.activeTranslationProducerIds.clear();
    this.speakerTranslationStates.next(new Map());
    this.translationProducerMap.next({});

    await sleep({ ms: 500 });
    this.updateValidated(false);
    //if on web, reload the page
    window.location.reload();
  }

  computeDimensionsMethod = ({
    containerWidthFraction = 1,
    containerHeightFraction = 1,
    mainSize,
    doStack = true,
    defaultFraction,
  }: {
    containerWidthFraction?: number;
    containerHeightFraction?: number;
    mainSize: number;
    doStack?: boolean;
    defaultFraction: number;
  }): ComponentSizes => {
    const parentWidth = window.innerWidth * containerWidthFraction;
    const parentHeight = window.innerHeight * containerHeightFraction * defaultFraction;
    let isWideScreen = parentWidth >= 768;

    if (!isWideScreen && parentWidth > 1.5 * parentHeight) {
      isWideScreen = true;
    }

    this.updateIsWideScreen(isWideScreen);

    const dimensions = this.calculateDimensions({
      parentWidth,
      parentHeight,
      isWideScreen,
      mainSize,
      doStack,
    });
    return dimensions;
  };

  private cleanupExpiredLiveSubtitles = () => {
    const now = Date.now();
    const current = this.liveSubtitleService.getLiveSubtitles();
    const next = new Map(current);

    for (const [key, subtitle] of next.entries()) {
      if (now >= subtitle.expiresAt || isSubtitleExpired(subtitle)) {
        next.delete(key);
      }
    }

    this.liveSubtitleService.setLiveSubtitles(next);
  };

  calculateDimensions({
    parentWidth,
    parentHeight,
    isWideScreen,
    mainSize,
    doStack,
  }: {
    parentWidth: number;
    parentHeight: number;
    isWideScreen: boolean;
    mainSize: number;
    doStack: boolean;
  }): ComponentSizes {
    if (doStack) {
      return isWideScreen
        ? {
          mainHeight: Math.floor(parentHeight),
          otherHeight: Math.floor(parentHeight),
          mainWidth: Math.floor((mainSize / 100) * parentWidth),
          otherWidth: Math.floor(((100 - mainSize) / 100) * parentWidth),
        }
        : {
          mainHeight: Math.floor((mainSize / 100) * parentHeight),
          otherHeight: Math.floor(((100 - mainSize) / 100) * parentHeight),
          mainWidth: Math.floor(parentWidth),
          otherWidth: Math.floor(parentWidth),
        };
    } else {
      return {
        mainHeight: Math.floor(parentHeight),
        otherHeight: Math.floor(parentHeight),
        mainWidth: Math.floor(parentWidth),
        otherWidth: Math.floor(parentWidth),
      };
    }
  }

  handleOrientationChange() {
    window.addEventListener('resize', this.handleResize.bind(this));
    window.addEventListener('orientationchange', this.handleResize.bind(this));
  }

  setupResizeListener() {
    this.handleResize();
  }

  orientation = window.innerHeight > window.innerWidth ? 'portrait' : 'landscape';

  async joinRoom(data: {
    socket: Socket;
    roomName: string;
    islevel: string;
    member: string;
    sec: string;
    apiUserName: string;
  }): Promise<ResponseJoinRoom | null> {
    const { socket, roomName, islevel, member, sec, apiUserName } = data;

    try {
      const response: ResponseJoinRoom | null = await this.joinRoomClient.joinRoomClient({
        socket,
        roomName,
        islevel,
        member,
        sec,
        apiUserName,
      });

      return response;
    } catch (error) {
      console.log('Error joining room:', error);
      throw new Error('Failed to join the room. Please check your connection and try again.');
    }
  }

  async join_Room({
    socket,
    roomName,
    islevel,
    member,
    sec,
    apiUserName,
    isLocal = false,
  }: {
    socket: Socket;
    roomName: string;
    islevel: string;
    member: string;
    sec: string;
    apiUserName: string;
    isLocal?: boolean;
  }): Promise<void> {
    let data: ResponseJoinRoom | null;

    if (!isLocal) {
      data = await this.joinRoom({
        socket,
        roomName,
        islevel,
        member,
        sec,
        apiUserName,
      });
    } else {
      const localData: ResponseJoinLocalRoom = await this.joinLocalRoom.joinLocalRoom({
        socket,
        roomName,
        islevel,
        member,
        sec,
        apiUserName,
        parameters: {
          showAlert:
            this.showAlert ||
            (() => {
              console.log('showAlert not defined');
            }),
          updateIsLoadingModalVisible: this.updateIsLoadingModalVisible,
          connectSocket: this.socketManager.connectSocket,
          connectLocalSocket: this.socketManager.connectLocalSocket,
          updateSocket: this.updateSocket,
          updateLocalSocket: this.updateLocalSocket,
          updateValidated: this.updateValidated,
          updateApiUserName: this.updateApiUserName,
          updateApiToken: this.updateApiToken,
          updateLink: this.updateLink,
          updateRoomName: this.updateRoomName,
          updateMember: this.updateMember,
        },
        checkConnect:
          this.localLink.length > 0 &&
          this.connectMediaSFU === true &&
          !this.link.value.includes('mediasfu.com'),
        localLink: this.localLink,
        joinMediaSFURoom: this.joinMediaSFURoom,
      });

      data = await createResponseJoinRoom({ localRoom: localData });
    }

    const updateAndComplete = async (data: ResponseJoinRoom) => {
      // Update room parameters
      try {
        // Check if roomRecvIPs is not empty
        if (!data.roomRecvIPs || data.roomRecvIPs.length === 0) {
          data.roomRecvIPs = ['none'];

          if (
            this.link.value !== "" &&
            this.link.value.includes("mediasfu.com") &&
            !isLocal
          ) {
            // Community Edition Only
            await this.receiveAllPipedTransports.receiveAllPipedTransports({
              community: true,
              nsock: this.getUpdatedAllParams().socket,
              parameters: { ...this.getAllParams(), ...this.mediaSFUFunctions() },
            });
          }
        }


        this.updateRoomParametersClient.updateRoomParametersClient({
          simulcastOff: this.simulcastOff,
            roomCapacity: this.roomCapacity ?? (this.noUIPreJoinOptions && 'capacity' in this.noUIPreJoinOptions ? this.noUIPreJoinOptions.capacity : undefined),
          parameters: {
            ...this.getAllParams(),
            ...this.mediaSFUFunctions(),
            data: data,
          },
        });

        if (data.isHost) {
          this.updateIslevel('2');
        } else {
          // Issue with isHost for local room
          if (islevel !== '2') {
            this.updateIslevel('1');
          }
        }

        if (data.secureCode && data.secureCode !== '') {
          this.updateAdminPasscode(data.secureCode);
        }

        if (data.rtpCapabilities) {
          try {
            const device_ = await this.createDeviceClient.createDeviceClient({
              rtpCapabilities: data.rtpCapabilities,
            });

            if (device_) {
              this.device.next(device_);
            }
          } catch (error) {
            console.error('Error creating device:', error);
          }
        }
      } catch (error) {
        console.error('Error in updateAndComplete:', error);
      }
    };

    if (data && data.success) {
      if (this.link.value !== '' && this.link.value.includes('mediasfu.com') && isLocal) {
        this.roomData.next(data);
        return;
      } else if (this.link.value !== '' && this.link.value.includes('mediasfu.com') && !isLocal) {
        // Update roomData
        if (this.roomData.value) {
          // Updating only the recording and meeting room parameters
          this.roomData.value.recordingParams = data.recordingParams;
          this.roomData.value.meetingRoomParams = data.meetingRoomParams;
          this.roomData.next(this.roomData.value);
        } else {
          this.roomData.next(data);
        }
      } else {
        // Update roomData
        this.roomData.next(data);
        if (!this.link.value.includes('mediasfu.com')) {
          this.roomData.value!.meetingRoomParams = data.meetingRoomParams;
        }
      }

      await updateAndComplete(data);
    } else {
      if (this.link.value !== '' && this.link.value.includes('mediasfu.com') && !isLocal) {
        // Join local room only
        if (this.roomData.value) {
          await updateAndComplete(this.roomData.value);
        }
        return;
      }

      // Might be a wrong room name or room is full or other error; check reason in data object if available
      try {
        if (this.showAlert && data?.reason) {
          this.showAlert({
            message: data.reason,
            type: 'danger',
            duration: 3000,
          });
        }
      } catch (error) {
        /* handle error */
      }
    }
  }


  onParticipantsFilterChange = (value: string): void => {
    if (value && value.length > 0) {
      this.filteredParticipants.next(
        this.participants.value.filter((participant) =>
          participant.name.toLowerCase().includes(value.toLowerCase()),
        ),
      );
      this.participantsCounter.next(this.filteredParticipants.value.length);
    } else {
      this.filteredParticipants.next(this.participants.value);
      this.participantsCounter.next(this.participants.value.length);
    }
  };

  updateStatesToInitialValues = async () => {
    const initialValues = initialValuesState as { [key: string]: any };
    const updateFunctions = this.getAllParams() as unknown as {
      [key: string]: (value: any) => void;
    };

    for (const key in initialValues) {
      if (Object.prototype.hasOwnProperty.call(initialValues, key)) {
        const updateFunctionName = `update${key.charAt(0).toUpperCase() + key.slice(1)}`;
        const updateFunction = updateFunctions[updateFunctionName];

        if (typeof updateFunction === 'function') {
          try {
            updateFunction(initialValues[key]);
          } catch {
            /* handle error */
          }
        }
      }
    }
  };

  faRecordVinyl = faRecordVinyl;
  faPlayCircle = faPlayCircle;
  faPauseCircle = faPauseCircle;
  faStopCircle = faStopCircle;
  faDotCircle = faDotCircle;
  faCog = faCog;
  faUsers = faUsers;
  faClock = faClock;
  faUserPlus = faUserPlus;
  faTools = faTools;
  faDesktop = faDesktop;
  faPoll = faPoll;
  faUserFriends = faUserFriends;
  faChalkboardTeacher = faChalkboardTeacher;
  faMicrophone = faMicrophone;
  faMicrophoneSlash = faMicrophoneSlash;
  faVideo = faVideo;
  faVideoSlash = faVideoSlash;
  faSync = faSync;
  faPhone = faPhone;
  faShareAlt = faShareAlt;
  faBars = faBars;
  faComments = faComments;
  faChartBar = faChartBar;

  onCloseMenuModal = () => {
    this.updateIsMenuModalVisible(false);
    if (this.activeSidebarContent.value === 'menu') {
      this.closeSidebar();
    }
  };

  onEventSettingsClose = () => {
    this.updateIsSettingsModalVisible(false);
  };

  onTranslationSettingsClose = () => {
    this.updateIsTranslationSettingsModalVisible(false);
  };

  onCoHostClose = () => {
    this.updateIsCoHostModalVisible(false);
  };

  onMediaSettingsClose = () => {
    this.updateIsMediaSettingsModalVisible(false);
  };

  onDisplaySettingsClose = () => {
    this.updateIsDisplaySettingsModalVisible(false);
  };

  onPollClose = () => {
    this.updateIsPollModalVisible(false);
  };

  onBreakoutRoomsClose = () => {
    this.updateIsBreakoutRoomsModalVisible(false);
  };

  onConfigureWhiteboardClose = () => {
    this.updateIsConfigureWhiteboardModalVisible(false);
  };

  onMessagesClose = () => {
    this.updateIsMessagesModalVisible(false);
  };

  onRecordingClose = () => {
    this.updateIsRecordingModalVisible(false);
  };

  onParticipantsClose = () => {
    this.updateIsParticipantsModalVisible(false);
  };

  onBackgroundClose = () => {
    this.updateIsBackgroundModalVisible(false);
  };

  onConfirmExitClose = () => {
    this.updateIsConfirmExitModalVisible(false);
  };

  onConfirmHereClose = () => {
    this.updateIsConfirmHereModalVisible(false);
  };

  onSuppressConfirmHere = () => {
    this.suppressConfirmHereForSession = true;
  };

  onScreenboardClose = () => {
    this.updateIsScreenboardModalVisible(false);
  };

  onShareEventClose = () => {
    this.updateIsShareEventModalVisible(false);
  };

  onAlertHide = () => {
    this.updateAlertVisible(false);
  };

  ScreenboardWidget = {
    component: Screenboard,
    inputs: {
      customWidth: this.componentSizes.value.mainWidth,
      customHeight: this.componentSizes.value.mainHeight,
      parameters: this.mediaSFUParameters,
      showAspect: this.shared.value,
    },
  };

  recordTimerWidget = {
    component: RecordTimerWidget,
    injector: this.createInjector({ recordingProgressTime: this.recordingProgressTime.value }),
  };

  updateRecordTimerWidget = (
    recordingProgressTime: string = this.recordingProgressTime.value,
  ): { component: any; injector: Injector } => {
    const recordTimerWidget = {
      component: RecordTimerWidget,
      injector: this.createInjector({ recordingProgressTime: recordingProgressTime }),
    };

    this.recordTimerWidget = { ...recordTimerWidget };

    this.cdr.markForCheck();

    return recordTimerWidget;
  };

  recordButton = [
    {
      icon: this.faRecordVinyl,
      text: 'Record',
      onPress: () => {
        this.launchRecording.launchRecording({
          updateIsRecordingModalVisible: this.updateIsRecordingModalVisible.bind(this),
          isRecordingModalVisible: this.isRecordingModalVisible.value,
          showAlert: this.showAlert.bind(this),
          stopLaunchRecord: this.stopLaunchRecord.value,
          canLaunchRecord: this.canLaunchRecord.value,
          recordingAudioSupport: this.recordingAudioSupport.value,
          recordingVideoSupport: this.recordingVideoSupport.value,
          updateCanRecord: this.updateCanRecord.bind(this),
          updateClearedToRecord: this.updateClearedToRecord.bind(this),
          recordStarted: this.recordStarted.value,
          recordPaused: this.recordPaused.value,
          localUIMode: this.localUIMode.value,
        });
      },
      activeColor: () => this.controlStripTextColor(),
      inActiveColor: () => this.controlStripTextColor(),
      show: true,
    },
  ];

  recordButtons: MainButtonAlt[] = [];

  recordButtonsArray: MainButtonAlt[] = [
    {
      icon: this.faPlayCircle,
      active: () => !this.recordPaused.value,
      onPress: () =>
        this.updateRecording.updateRecording({
          parameters: { ...this.getAllParams(), ...this.mediaSFUFunctions() },
        }),
      activeColor: () => this.controlStripTextColor(),
      inActiveColor: () => this.controlStripTextColor(),
      alternateIcon: this.faPauseCircle,
      show: () => true,
    },
    {
      icon: this.faStopCircle,
      active: () => false,
      onPress: () =>
        this.stopRecording.stopRecording({
          parameters: { ...this.getAllParams(), ...this.mediaSFUFunctions() },
        }),
      activeColor: 'green',
      inActiveColor: () => this.controlStripTextColor(),
      show: () => true,
    },
    {
      customComponent: () => this.updateRecordTimerWidget(),
      show: () => true,
      active: () => false,
    },
    {
      icon: this.faDotCircle,
      active: () => false,
      onPress: () => console.log('Status pressed'),
      activeColor: () => this.controlStripTextColor(),
      inActiveColor: () => (this.recordPaused.value ? 'yellow' : 'red'),
      show: () => true,
    },
    {
      icon: this.faCog,
      active: () => false,
      onPress: () =>
        this.launchRecording.launchRecording({
          updateIsRecordingModalVisible: this.updateIsRecordingModalVisible.bind(this),
          isRecordingModalVisible: this.isRecordingModalVisible.value,
          showAlert: this.showAlert.bind(this),
          stopLaunchRecord: this.stopLaunchRecord.value,
          canLaunchRecord: this.canLaunchRecord.value,
          recordingAudioSupport: this.recordingAudioSupport.value,
          recordingVideoSupport: this.recordingVideoSupport.value,
          updateCanRecord: this.updateCanRecord.bind(this),
          updateClearedToRecord: this.updateClearedToRecord.bind(this),
          recordStarted: this.recordStarted.value,
          recordPaused: this.recordPaused.value,
          localUIMode: this.localUIMode.value,
        }),
      activeColor: 'green',
      inActiveColor: () => this.controlStripTextColor(),
      show: () => true,
    },
  ];

  async updateRecordButtons() {
    const recordButtons = this.recordButtonsArray.map((button) => {
      return {
        ...button,
        active: typeof button.active === 'function' ? button.active() : button.active,
        show: typeof button.show === 'function' ? button.show() : button.show,
        customComponent: button.customComponent
          ? typeof button.customComponent === 'function'
            ? button.customComponent()
            : button.customComponent
          : undefined,
        activeColor:
          typeof button.activeColor === 'function' ? button.activeColor() : button.activeColor,
        inActiveColor:
          typeof button.inActiveColor === 'function'
            ? button.inActiveColor()
            : button.inActiveColor,
      };
    });
    this.recordButtons = [...recordButtons];
    await this.updateMenuRecordWidget(recordButtons);
    this.updateCustomMenuButtons();
    this.updateControlBroadcastButtons();

    this.cdr.markForCheck();
  }

  // Create instances of the custom widgets
  menuWidget = {
    component: MenuWidget,
    injector: this.createInjector({
      icon: this.faBars,
      badgeValue: this.totalReqWait.value,
      iconColor: 'currentColor',
      showBadge: true,
    }),
  };

  private buildMessageWidget() {
    return {
      component: MessageWidget,
      injector: this.createInjector({
        icon: this.faComments,
        showBadge: this.showMessagesBadge.value,
        badgeValue: '*',
        iconColor: this.controlStripTextColor(),
      }),
    };
  }

  messageWidget = this.buildMessageWidget();

  menuRecordWidget = {
    component: MenuRecordWidget,
    injector: this.createInjector({
      buttons: this.recordButtons,
      showAspect: true,
      direction: 'horizontal',
    }),
  };

  updateMenuRecordWidget = (recordButtons: MainButtonAlt[] = this.recordButtons): any => {
    const menuRecordWidget = {
      component: MenuRecordWidget,
      injector: this.createInjector({
        buttons: recordButtons,
        showAspect: true,
        direction: 'horizontal',
      }),
    };

    this.menuRecordWidget = { ...menuRecordWidget };

    this.cdr.markForCheck();

    return menuRecordWidget;
  };

  menuParticipantsWidget = {
    component: MenuParticipantsWidget,
    injector: this.createInjector({
      icon: this.faUsers,
      participantsCounter: this.participantsCounter.value,
      iconColor: 'currentColor',
    }),
  };

  updateMenuParticipantsWidget = (count: number = this.participantsCounter.value): any => {
    const menuParticipantsWidget = {
      component: MenuParticipantsWidget,
      injector: this.createInjector({
        icon: this.faUsers,
        participantsCounter: count,
        iconColor: 'currentColor',
      }),
    };

    this.menuParticipantsWidget = { ...menuParticipantsWidget };

    this.cdr.markForCheck();

    return menuParticipantsWidget;
  };

  customMenuButtonsArray: MainCustomButton[] = [
    {
      icon: this.faRecordVinyl,
      text: 'Record',
      action: () => {
        if (this.openMenuPanelContent('recording')) {
          return;
        }

        this.launchRecording.launchRecording({
          updateIsRecordingModalVisible: this.updateIsRecordingModalVisible.bind(this),
          isRecordingModalVisible: this.isRecordingModalVisible.value,
          showAlert: this.showAlert.bind(this),
          stopLaunchRecord: this.stopLaunchRecord.value,
          canLaunchRecord: this.canLaunchRecord.value,
          recordingAudioSupport: this.recordingAudioSupport.value,
          recordingVideoSupport: this.recordingVideoSupport.value,
          updateCanRecord: this.updateCanRecord.bind(this),
          updateClearedToRecord: this.updateClearedToRecord.bind(this),
          recordStarted: this.recordStarted.value,
          recordPaused: this.recordPaused.value,
          localUIMode: this.localUIMode.value,
        });
      },
      show: () => !this.showRecordButtons.value && this.islevel.value == '2',
    },
    {
      customComponent: () => this.updateMenuRecordWidget(),
      show: () => this.showRecordButtons.value && this.islevel.value == '2',
      action: () => console.log('record buttons pressed'),
    },
    {
      icon: this.faCog,
      text: 'Event Settings',
      action: () => {
        if (this.openMenuPanelContent('eventSettings')) {
          return;
        }

        this.launchSettings.launchSettings({
          updateIsSettingsModalVisible: this.updateIsSettingsModalVisible.bind(this),
          isSettingsModalVisible: this.isSettingsModalVisible.value,
        });
      },
      show: () => this.islevel.value == '2',
    },
    {
      icon: faLanguage,
      text: 'Translation',
      action: () => {
        if (this.openMenuPanelContent('translation')) {
          return;
        }

        this.updateIsTranslationSettingsModalVisible(true);
      },
      show: () => this.translationSupported.value || this.canUsePersonalTranslation,
    },
    {
      icon: this.faUsers,
      text: 'Requests',
      action: () => {
        if (this.openMenuPanelContent('requests')) {
          return;
        }

        this.launchRequests.launchRequests({
          updateIsRequestsModalVisible: this.updateIsRequestsModalVisible.bind(this),
          isRequestsModalVisible: this.isRequestsModalVisible.value,
        });
      },
      show: () =>
        this.islevel.value == '2' ||
        ((this.coHostResponsibility.value &&
          this.coHost.value &&
          this.coHost.value === this.member.value &&
          !!this.coHostResponsibility?.value?.find((item) => item.name === 'media')?.value) ??
          false) ||
        false,
    },
    {
      icon: this.faClock,
      text: 'Waiting',
      action: () => {
        if (this.openMenuPanelContent('waiting')) {
          return;
        }

        this.launchWaiting.launchWaiting({
          updateIsWaitingModalVisible: this.updateIsWaitingModalVisible.bind(this),
          isWaitingModalVisible: this.isWaitingModalVisible.value,
        });
      },
      show: () =>
        this.islevel.value == '2' ||
        (this.coHostResponsibility.value &&
          this.coHost.value &&
          this.coHost.value === this.member.value &&
          this.coHostResponsibility?.value?.find((item) => item.name === 'waiting')?.value ===
          true) ||
        false,
    },
    {
      icon: this.faUserPlus,
      text: 'Co-host',
      action: () => {
        if (this.openMenuPanelContent('coHost')) {
          return;
        }

        this.launchCoHost.launchCoHost({
          updateIsCoHostModalVisible: this.updateIsCoHostModalVisible.bind(this),
          isCoHostModalVisible: this.isCoHostModalVisible.value,
        });
      },
      show: () => this.islevel.value == '2',
    },
    {
      icon: this.faTools,
      text: 'Set Media',
      action: () => {
        if (this.shouldUseSidebar()) {
          void this.updateActiveSidebarContent(
            'mediaSettings',
            this.activeSidebarContent.value !== 'none' &&
              this.activeSidebarContent.value !== 'mediaSettings',
          );
          return;
        }

        if (this.isMobileMenuShellActive()) {
          void this.updateActiveMobileMenuContent(
            'mediaSettings',
            this.mobileMenuShellContent() !== 'none' &&
              this.mobileMenuShellContent() !== 'mediaSettings',
          );
          return;
        }

        void this.launchMediaSettings.launchMediaSettings({
          updateIsMediaSettingsModalVisible: this.updateIsMediaSettingsModalVisible.bind(this),
          isMediaSettingsModalVisible: this.isMediaSettingsModalVisible.value,
          audioInputs: this.audioInputs.value,
          videoInputs: this.videoInputs.value,
          updateAudioInputs: this.updateAudioInputs.bind(this),
          updateVideoInputs: this.updateVideoInputs.bind(this),
        });
      },
      show: () => true,
    },
    {
      icon: this.faDesktop,
      text: 'Display',
      action: () => {
        if (this.openMenuPanelContent('displaySettings')) {
          return;
        }

        this.launchDisplaySettings.launchDisplaySettings({
          updateIsDisplaySettingsModalVisible: this.updateIsDisplaySettingsModalVisible.bind(this),
          isDisplaySettingsModalVisible: this.isDisplaySettingsModalVisible.value,
        });
      },
      show: () => true,
    },
    {
      icon: this.faPoll,
      text: 'Poll',
      action: () => {
        if (this.openMenuPanelContent('poll')) {
          return;
        }

        this.launchPoll.launchPoll({
          updateIsPollModalVisible: this.updateIsPollModalVisible.bind(this),
          isPollModalVisible: this.isPollModalVisible.value,
        });
      },
      show: () => true,
    },
    {
      icon: this.faUserFriends,
      text: 'Breakout Rooms',
      action: () => {
        if (this.openMenuPanelContent('breakoutRooms')) {
          return;
        }

        this.launchBreakoutRooms.launchBreakoutRooms({
          updateIsBreakoutRoomsModalVisible: this.updateIsBreakoutRoomsModalVisible.bind(this),
          isBreakoutRoomsModalVisible: this.isBreakoutRoomsModalVisible.value,
        });
      },
      show: () => this.islevel.value == '2',
    },
    {
      icon: this.faChalkboardTeacher,
      text: 'Whiteboard',
      action: () => {
        if (this.openMenuPanelContent('configureWhiteboard')) {
          return;
        }

        this.launchConfigureWhiteboard.launchConfigureWhiteboard({
          updateIsConfigureWhiteboardModalVisible:
            this.updateIsConfigureWhiteboardModalVisible.bind(this),
          isConfigureWhiteboardModalVisible: this.isConfigureWhiteboardModalVisible.value,
        });
      },
      show: () => this.islevel.value == '2',
    },
  ];

  customMenuButtons: MainCustomButton[] = [];

  updateCustomMenuButtons() {
    this.customMenuButtons = this.customMenuButtonsArray.map((button) => {
      return {
        ...button,
        show: typeof button.show === 'function' ? button.show() : button.show,
        customComponent: button.customComponent
          ? typeof button.customComponent === 'function'
            ? button.customComponent()
            : button.customComponent
          : undefined,
      };
    });
  }

  controlBroadcastButtons: ButtonTouch[] = [];

  updateControlBroadcastButtons() {
    this.controlBroadcastButtons = this.controlBroadcastButtonsArray.map((button) => {
      return {
        ...button,
        show: typeof button.show === 'function' ? button.show() : button.show,
        active: typeof button.active === 'function' ? button.active() : button.active,
        customComponent: button.customComponent
          ? typeof button.customComponent === 'function'
            ? button.customComponent()
            : button.customComponent
          : undefined,
      };
    });
  }

  controlBroadcastButtonsArray: ButtonTouch[] = [
    {
      icon: faMoon,
      alternateIcon: faSun,
      active: () => this.modernMenuDarkMode.value,
      onPress: () => this.updateModernThemeDarkMode(!this.modernMenuDarkMode.value),
      activeColor: 'rgba(255,255,255,0.9)',
      inActiveColor: 'rgba(0,0,0,0.9)',
      show: () => true,
    },
    {
      icon: this.faUsers,
      active: true,
      alternateIcon: this.faUsers,
      onPress: () =>
        this.launchParticipants.launchParticipants({
          updateIsParticipantsModalVisible: this.updateIsParticipantsModalVisible.bind(this),
          isParticipantsModalVisible: this.isParticipantsModalVisible.value,
        }),
      backgroundColor: { default: 'transparent' },
      activeColor: () => this.controlStripTextColor(),
      inActiveColor: () => this.controlStripTextColor(),
      show: () => this.islevel.value == '2',
    },
    {
      icon: this.faShareAlt,
      active: true,
      alternateIcon: this.faShareAlt,
      onPress: () => this.updateIsShareEventModalVisible(!this.isShareEventModalVisible.value),
      backgroundColor: { default: 'transparent' },
      activeColor: () => this.controlStripTextColor(),
      inActiveColor: () => this.controlStripTextColor(),
      show: () => true,
    },
    {
      customComponent: () => this.messageWidget,
      onPress: () =>
        this.launchMessages.launchMessages({
          updateIsMessagesModalVisible: this.updateIsMessagesModalVisible.bind(this),
          isMessagesModalVisible: this.isMessagesModalVisible.value,
        }),
      show: () => true,
    },
    {
      icon: this.faSync,
      active: true,
      alternateIcon: this.faSync,
      onPress: () =>
        this.switchVideoAlt.switchVideoAlt({
          parameters: {
            ...this.getAllParams(),
            ...this.mediaSFUFunctions(),
          },
        }),
      backgroundColor: { default: 'transparent' },
      activeColor: () => this.controlStripTextColor(),
      inActiveColor: () => this.controlStripTextColor(),
      show: () => this.islevel.value == '2',
    },
    {
      icon: this.faVideoSlash,
      alternateIcon: this.faVideo,
      active: () => this.videoActive.value,
      onPress: () =>
        this.clickVideo.clickVideo({
          parameters: {
            ...this.getAllParams(),
            ...this.mediaSFUFunctions(),
          },
        }),
      show: () => this.islevel.value == '2',
      activeColor: 'green',
      inActiveColor: 'red',
    },
    {
      icon: this.faMicrophoneSlash,
      alternateIcon: this.faMicrophone,
      active: () => this.micActive.value,
      onPress: () =>
        this.clickAudio.clickAudio({
          parameters: {
            ...this.getAllParams(),
            ...this.mediaSFUFunctions(),
          },
        }),
      activeColor: 'green',
      inActiveColor: 'red',
      show: () => this.islevel.value == '2',
    },
    {
      icon: this.faPhone,
      active: this.endCallActive.value,
      onPress: () =>
        this.launchConfirmExit.launchConfirmExit({
          updateIsConfirmExitModalVisible: this.updateIsConfirmExitModalVisible.bind(this),
          isConfirmExitModalVisible: this.isConfirmExitModalVisible.value,
        }),
      activeColor: 'green',
      inActiveColor: 'red',
      show: () => true,
    },
    {
      icon: this.faPhone,
      active: this.endCallActive.value,
      onPress: () => console.log('End Call pressed'),
      activeColor: 'transparent',
      inActiveColor: 'transparent',
      backgroundColor: { default: 'transparent' },
      show: () => false,
    },
  ];

  controlChatButtons: ButtonTouch[] = [];

  controlChatButtonsArray: ButtonTouch[] = [
    {
      icon: faMoon,
      alternateIcon: faSun,
      active: () => this.modernMenuDarkMode.value,
      onPress: () => this.updateModernThemeDarkMode(!this.modernMenuDarkMode.value),
      activeColor: 'rgba(255,255,255,0.9)',
      inActiveColor: 'rgba(0,0,0,0.9)',
      show: true,
    },
    {
      icon: this.faShareAlt,
      active: true,
      alternateIcon: this.faShareAlt,
      onPress: () => this.updateIsShareEventModalVisible(!this.isShareEventModalVisible.value),
      activeColor: 'black',
      inActiveColor: 'black',
      show: true,
    },
    {
      customComponent: () => this.messageWidget,
      onPress: () =>
        this.launchMessages.launchMessages({
          updateIsMessagesModalVisible: this.updateIsMessagesModalVisible.bind(this),
          isMessagesModalVisible: this.isMessagesModalVisible.value,
        }),
      show: true,
    },
    {
      icon: this.faSync,
      active: true,
      alternateIcon: this.faSync,
      onPress: () =>
        this.switchVideoAlt.switchVideoAlt({
          parameters: {
            ...this.getAllParams(),
            ...this.mediaSFUFunctions(),
          },
        }),
      activeColor: 'black',
      inActiveColor: 'black',
      show: true,
    },
    {
      icon: this.faVideoSlash,
      alternateIcon: this.faVideo,
      active: () => this.videoActive.value,
      onPress: () =>
        this.clickVideo.clickVideo({
          parameters: {
            ...this.getAllParams(),
            ...this.mediaSFUFunctions(),
          },
        }),
      activeColor: 'green',
      inActiveColor: 'red',
      show: true,
    },
    {
      icon: this.faMicrophoneSlash,
      alternateIcon: this.faMicrophone,
      active: () => this.micActive.value,
      onPress: () =>
        this.clickAudio.clickAudio({
          parameters: {
            ...this.getAllParams(),
            ...this.mediaSFUFunctions(),
          },
        }),
      activeColor: 'green',
      inActiveColor: 'red',
      show: true,
    },
    {
      icon: this.faPhone,
      active: this.endCallActive.value,
      onPress: () =>
        this.launchConfirmExit.launchConfirmExit({
          updateIsConfirmExitModalVisible: this.updateIsConfirmExitModalVisible.bind(this),
          isConfirmExitModalVisible: this.isConfirmExitModalVisible.value,
        }),
      activeColor: 'green',
      inActiveColor: 'red',
      show: true,
    },
  ];

  updateControlChatButtons() {
    this.controlChatButtons = this.controlChatButtonsArray.map((button) => {
      return {
        ...button,
        show: typeof button.show === 'function' ? button.show() : button.show,
        active: typeof button.active === 'function' ? button.active() : button.active,
      };
    });
  }

  screenShareWidget = {
    component: ScreenShareWidget,
    injector: this.createInjector({
      disabled: !this.screenShareActive.value,
      iconColor: 'currentColor',
    }),
  };

  controlButtons: any[] = [
    {
      name: () => (this.micActive.value ? 'Mute' : 'Unmute'),
      icon: this.faMicrophoneSlash,
      alternateIcon: this.faMicrophone,
      active: this.micActive.value,
      onPress: () =>
        this.clickAudio.clickAudio({
          parameters: {
            ...this.getAllParams(),
            ...this.mediaSFUFunctions(),
          },
        }),
      activeColor: 'green',
      inActiveColor: 'red',
      disabled: this.audioSwitching.value,
      show: true,
    },
    {
      name: () => (this.videoActive.value ? 'Video Off' : 'Video On'),
      icon: this.faVideoSlash,
      alternateIcon: this.faVideo,
      active: this.videoActive.value,
      onPress: () =>
        this.clickVideo.clickVideo({
          parameters: {
            ...this.getAllParams(),
            ...this.mediaSFUFunctions(),
            MediaStream,
            MediaStreamTrack,
            mediaDevices: navigator.mediaDevices,
            device: this.device.value,
            socket: this.socket.value,
            showAlert: this.showAlert.bind(this),
            checkPermission: this.checkPermission.checkPermission,
            streamSuccessVideo: this.streamSuccessVideo.streamSuccessVideo,
            hasCameraPermission: this.hasCameraPermission.value,
            requestPermissionCamera: this.requestPermissionCamera.bind(this),
            checkMediaPermission: 'web' !== 'web',
          },
        }),
      activeColor: 'green',
      inActiveColor: 'red',
      disabled: this.videoSwitching.value,
      show: true,
    },
    {
      name: 'Share Screen',
      //inverted active for inactive state
      icon: faDesktop,
      alternateIconComponent: this.screenShareWidget,
      active: true,
      onPress: () =>
        this.clickScreenShare.clickScreenShare({
          parameters: {
            ...this.getAllParams(),
            ...this.mediaSFUFunctions(),
            mediaDevices: navigator.mediaDevices,
          },
        }),
      activeColor: 'green',
      inActiveColor: 'red',
      disabled: false,
      show: true,
    },
    {
      name: 'End',
      icon: this.faPhone,
      active: this.endCallActive.value,
      onPress: () =>
        this.launchConfirmExit.launchConfirmExit({
          updateIsConfirmExitModalVisible: this.updateIsConfirmExitModalVisible.bind(this),
          isConfirmExitModalVisible: this.isConfirmExitModalVisible.value,
        }),
      activeColor: 'green',
      inActiveColor: 'red',
      disabled: false,
      show: true,
    },
    {
      name: 'People',
      icon: this.faUsers,
      active: this.participantsActive.value,
      onPress: () =>
        this.shouldUseSidebar()
          ? this.updateActiveSidebarContent('participants')
          : this.launchParticipants.launchParticipants({
              updateIsParticipantsModalVisible: this.updateIsParticipantsModalVisible.bind(this),
              isParticipantsModalVisible: this.isParticipantsModalVisible.value,
            }),
      activeColor: () => this.controlStripTextColor(),
      inActiveColor: () => this.controlStripTextColor(),
      disabled: false,
      show: true,
    },
    {
      name: 'Menu',
      customComponent: this.menuWidget,
      customName: 'Menu',
      onPress: () =>
        this.shouldUseSidebar()
          ? this.updateActiveSidebarContent('menu')
          : this.launchMenuModal.launchMenuModal({
              updateIsMenuModalVisible: this.updateIsMenuModalVisible.bind(this),
              isMenuModalVisible: this.isMenuModalVisible.value,
            }),
      show: true,
    },
    {
      name: 'Chat',
      customComponent: () => this.messageWidget,
      customName: 'Messages',
      onPress: () =>
        this.shouldUseSidebar()
          ? this.updateActiveSidebarContent('messages')
          : this.launchMessages.launchMessages({
              updateIsMessagesModalVisible: this.updateIsMessagesModalVisible.bind(this),
              isMessagesModalVisible: this.isMessagesModalVisible.value,
            }),
      show: true,
    },
    {
      name: 'Record',
      icon: this.faRecordVinyl,
      onPress: () =>
        this.launchRecording.launchRecording({
          updateIsRecordingModalVisible: this.updateIsRecordingModalVisible.bind(this),
          isRecordingModalVisible: this.isRecordingModalVisible.value,
          showAlert: this.showAlert.bind(this),
          stopLaunchRecord: this.stopLaunchRecord.value,
          canLaunchRecord: this.canLaunchRecord.value,
          recordingAudioSupport: this.recordingAudioSupport.value,
          recordingVideoSupport: this.recordingVideoSupport.value,
          updateCanRecord: this.updateCanRecord.bind(this),
          updateClearedToRecord: this.updateClearedToRecord.bind(this),
          recordStarted: this.recordStarted.value,
          recordPaused: this.recordPaused.value,
          localUIMode: this.localUIMode.value,
        }),
      activeColor: () => this.controlStripTextColor(),
      inActiveColor: () => this.controlStripTextColor(),
      disabled: false,
      show: () => this.shouldUseSidebar() && !this.showRecordButtons.value && this.islevel.value == '2',
    },
    {
      name: 'Media',
      icon: this.faTools,
      onPress: () =>
        this.launchMediaSettings.launchMediaSettings({
          updateIsMediaSettingsModalVisible: this.updateIsMediaSettingsModalVisible.bind(this),
          isMediaSettingsModalVisible: this.isMediaSettingsModalVisible.value,
          audioInputs: this.audioInputs.value,
          videoInputs: this.videoInputs.value,
          updateAudioInputs: this.updateAudioInputs.bind(this),
          updateVideoInputs: this.updateVideoInputs.bind(this),
        }),
      activeColor: () => this.controlStripTextColor(),
      inActiveColor: () => this.controlStripTextColor(),
      disabled: false,
      show: () => this.shouldUseSidebar(),
    },
    {
      name: 'Display',
      icon: this.faDesktop,
      onPress: () =>
        this.launchDisplaySettings.launchDisplaySettings({
          updateIsDisplaySettingsModalVisible: this.updateIsDisplaySettingsModalVisible.bind(this),
          isDisplaySettingsModalVisible: this.isDisplaySettingsModalVisible.value,
        }),
      activeColor: () => this.controlStripTextColor(),
      inActiveColor: () => this.controlStripTextColor(),
      disabled: false,
      show: () => this.shouldUseSidebar(),
    },
    {
      name: 'Requests',
      icon: this.faUserPlus,
      onPress: () =>
        this.launchRequests.launchRequests({
          updateIsRequestsModalVisible: this.updateIsRequestsModalVisible.bind(this),
          isRequestsModalVisible: this.isRequestsModalVisible.value,
        }),
      activeColor: () => this.controlStripTextColor(),
      inActiveColor: () => this.controlStripTextColor(),
      disabled: false,
      show: () =>
        this.shouldUseSidebar() && (
          this.islevel.value == '2' ||
          ((this.coHostResponsibility.value &&
          this.coHost.value &&
          this.coHost.value === this.member.value &&
          !!this.coHostResponsibility?.value?.find((item) => item.name === 'media')?.value) ??
          false)
        ),
    },
    {
      name: 'Polls',
      icon: this.faPoll,
      onPress: () =>
        this.launchPoll.launchPoll({
          updateIsPollModalVisible: this.updateIsPollModalVisible.bind(this),
          isPollModalVisible: this.isPollModalVisible.value,
        }),
      activeColor: () => this.controlStripTextColor(),
      inActiveColor: () => this.controlStripTextColor(),
      disabled: false,
      show: () => this.shouldUseSidebar() && (this.islevel.value == '2' || this.polls.value.length > 0),
    },
    {
      name: 'Rooms',
      icon: this.faUserFriends,
      onPress: () =>
        this.launchBreakoutRooms.launchBreakoutRooms({
          updateIsBreakoutRoomsModalVisible: this.updateIsBreakoutRoomsModalVisible.bind(this),
          isBreakoutRoomsModalVisible: this.isBreakoutRoomsModalVisible.value,
        }),
      activeColor: () => this.controlStripTextColor(),
      inActiveColor: () => this.controlStripTextColor(),
      disabled: false,
      show: () => this.shouldUseSidebar() && this.islevel.value == '2',
    },
  ];

  async connect_Socket(
    apiUserName: string,
    token: string,
    skipSockets: boolean = false
  ): Promise<Socket | null> {

    const socketDefault = this.socket.value;
    const socketAlt =
      this.connectMediaSFU && this.localSocket!.value && this.localSocket!.value.id
        ? this.localSocket!.value
        : socketDefault;

    if (this.socket.value && this.socket.value.id) {
      if (!skipSockets) {
        // Event listeners on socketDefault
        // participant-rejoin-v1: another tab or device of this participant took over. Explain it and offer
        // "Use this one" (reloads the page); never rejoin on our own. The disconnect that follows stays quiet.
        socketDefault.on('session-replaced', async (data: SessionReplacedData) => {
          await sessionReplaced({ data, showAlert: this.showAlert.bind(this) });
        });

        socketDefault.on('disconnect', async () => {
          await this.disconnect.disconnect({
            showAlert: this.showAlert.bind(this),
            redirectURL: this.redirectURL.value,
            onWeb: true,
            updateValidated: this.updateValidated.bind(this),
          });
          if (this.videoAlreadyOn.value) {
            await this.clickVideo.clickVideo({
              parameters: { ...this.getAllParams(), ...this.mediaSFUFunctions() },
            });
          }
          if (this.audioAlreadyOn.value) {
            await this.clickAudio.clickAudio({
              parameters: { ...this.getAllParams(), ...this.mediaSFUFunctions() },
            });
          }
          await this.closeAndReset();
        });

        socketDefault.on('allMembers', async (membersData: AllMembersData) => {
          if (membersData) {
            this.syncSpeakerTranslationStatesFromMembers(membersData.members);

            await this.allMembers.allMembers({
              apiUserName: apiUserName,
              apiKey: '', //not recommended - use apiToken instead. Use for testing/development only
              apiToken: token,
              members: membersData.members,
              requestss: membersData.requests ? membersData.requests : this.requestList.value,
              coHoste: membersData.coHost ? membersData.coHost : this.coHost.value,
              coHostRes: membersData.coHostResponsibilities
                ? membersData.coHostResponsibilities
                : this.coHostResponsibility.value,
              parameters: { ...this.getAllParams(), ...this.mediaSFUFunctions() },
              consume_sockets: this.consume_sockets.value,
            });

            setTimeout(() => {
              void this.pauseTranslatedOriginalsForMembers(membersData.members);
            }, 2000);
          }
        });

        socketDefault.on('allMembersRest', async (membersData: AllMembersRestData) => {
          if (membersData) {
            this.syncSpeakerTranslationStatesFromMembers(membersData.members);

            await this.allMembersRest.allMembersRest({
              apiUserName: apiUserName,
              apiKey: '', // not recommended - use apiToken instead. Use for testing/development only
              members: membersData.members,
              apiToken: token,
              settings: membersData.settings,
              coHoste: membersData.coHost ? membersData.coHost : this.coHost.value,
              coHostRes: membersData.coHostResponsibilities
                ? membersData.coHostResponsibilities
                : this.coHostResponsibility.value,
              parameters: { ...this.getAllParams(), ...this.mediaSFUFunctions() },
              consume_sockets: this.consume_sockets.value,
            });

            setTimeout(() => {
              void this.pauseTranslatedOriginalsForMembers(membersData.members);
            }, 2000);
          }
        });

        socketDefault.on('userWaiting', async ({ name }: { name: string }) => {
          await this.userWaiting.userWaiting({
            name,
            showAlert: this.showAlert.bind(this),
            totalReqWait: this.totalReqWait.value,
            updateTotalReqWait: this.updateTotalReqWait.bind(this),
          });
        });

        socketDefault.on('personJoined', async ({ name, displayName }: { name: string; displayName?: string }) => {
          this.personJoined.personJoined({
            // The notice only displays this name, so the readable label (displayName) rides in it.
            name: displayName || this.participants.value.find((p) => p.name === name)?.displayName || name,
            showAlert: this.showAlert.bind(this),
          });
        });

        socketDefault.on(
          'allWaitingRoomMembers',
          async (waiting_data: AllWaitingRoomMembersData) => {
            await this.allWaitingRoomMembers.allWaitingRoomMembers({
              waitingParticipants: waiting_data.waitingParticipants
                ? waiting_data.waitingParticipants
                : waiting_data.waitingParticipantss
                  ? waiting_data.waitingParticipantss
                  : this.waitingRoomList.value,
              updateTotalReqWait: this.updateTotalReqWait.bind(this),
              updateWaitingRoomList: this.updateWaitingRoomList.bind(this),
            });
          },
        );

        socketDefault.on('ban', async ({ name }: { name: string }) => {
          await this.banParticipant.banParticipant({
            name,
            parameters: { ...this.getAllParams(), ...this.mediaSFUFunctions() },
          });
        });

        socketDefault.on('updatedCoHost', async (cohost_data: UpdatedCoHostData) => {
          await this.updatedCoHost.updatedCoHost({
            coHost: cohost_data.coHost ? cohost_data.coHost : this.coHost.value,
            coHostResponsibility: cohost_data.coHostResponsibilities
              ? cohost_data.coHostResponsibilities
              : this.coHostResponsibility.value,
            youAreCoHost: this.youAreCoHost.value,
            updateCoHost: this.updateCoHost.bind(this),
            updateCoHostResponsibility: this.updateCoHostResponsibility.bind(this),
            updateYouAreCoHost: this.updateYouAreCoHost.bind(this),
            showAlert: this.showAlert.bind(this),
            eventType: this.eventType.value,
            islevel: this.islevel.value,
            member: this.member.value,
          });
        });

        socketDefault.on(
          'participantRequested',
          async ({ userRequest }: { userRequest: Request }) => {
            await this.participantRequested.participantRequested({
              userRequest,
              requestList: this.requestList.value,
              waitingRoomList: this.waitingRoomList.value,
              updateTotalReqWait: this.updateTotalReqWait.bind(this),
              updateRequestList: this.updateRequestList.bind(this),
            });
          },
        );

        socketDefault.on('screenProducerId', async ({ producerId }: { producerId: string }) => {
          this.screenProducerId.screenProducerId({
            producerId,
            screenId: this.screenId.value,
            membersReceived: this.membersReceived.value,
            shareScreenStarted: this.shareScreenStarted.value,
            deferScreenReceived: this.deferScreenReceived.value,
            participants: this.participants.value,
            updateScreenId: this.updateScreenId.bind(this),
            updateShareScreenStarted: this.updateShareScreenStarted.bind(this),
            updateDeferScreenReceived: this.updateDeferScreenReceived.bind(this),
          });
        });

        socketDefault.on('updateMediaSettings', async ({ settings }: { settings: Settings }) => {
          this.updateMediaSettings.updateMediaSettings({
            settings,
            updateAudioSetting: this.updateAudioSetting.bind(this),
            updateVideoSetting: this.updateVideoSetting.bind(this),
            updateScreenshareSetting: this.updateScreenshareSetting.bind(this),
            updateChatSetting: this.updateChatSetting.bind(this),
          });
        });

        socketDefault.on(
          'producer-media-paused',
          async ({
            producerId,
            kind,
            name,
          }: {
            producerId: string;
            kind: 'video' | 'audio' | 'screenshare' | 'screen';
            name: string;
          }) => {
            await this.producerMediaPaused.producerMediaPaused({
              producerId,
              kind,
              name,
              parameters: { ...this.getAllParams(), ...this.mediaSFUFunctions() },
            });
          },
        );

        socketDefault.on(
          'producer-media-resumed',
          async ({ kind, name }: { kind: 'audio'; name: string }) => {
            await this.producerMediaResumed.producerMediaResumed({
              kind,
              name,
              parameters: { ...this.getAllParams(), ...this.mediaSFUFunctions() },
            });
          },
        );

        socketDefault.on(
          'producer-media-closed',
          async ({
            producerId,
            kind,
          }: {
            producerId: string;
            kind: 'video' | 'audio' | 'screenshare' | 'screen';
          }) => {
            if (producerId && kind) {
              await this.producerMediaClosed.producerMediaClosed({
                producerId,
                kind,
                parameters: { ...this.getAllParams(), ...this.mediaSFUFunctions() },
              });
            }
          },
        );

        socketDefault.on(
          'controlMediaHost',
          async ({ type }: { type: 'video' | 'audio' | 'screenshare' | 'chat' | 'all' }) => {
            await this.controlMediaHost.controlMediaHost({
              type,
              parameters: { ...this.getAllParams(), ...this.mediaSFUFunctions() },
            });
          },
        );

        socketDefault.on('meetingEnded', async () => {
          await this.meetingEnded.meetingEnded({
            showAlert: this.showAlert.bind(this),
            redirectURL: this.redirectURL.value,
            onWeb: true,
            eventType: this.eventType.value,
            updateValidated: this.updateValidated.bind(this),
          });

          if (this.videoAlreadyOn.value) {
            await this.clickVideo.clickVideo({
              parameters: {
                ...this.getAllParams(),
                ...this.mediaSFUFunctions(),
              },
            });
          }
          if (this.audioAlreadyOn.value) {
            await this.clickAudio.clickAudio({
              parameters: {
                ...this.getAllParams(),
                ...this.mediaSFUFunctions(),
              },
            });
          }

          await this.closeAndReset();
        });

        socketDefault.on('disconnectUserSelf', async () => {
          await this.disconnectUserSelf.disconnectUserSelf({
            socket: socketDefault,
            member: this.member.value,
            roomName: this.roomName.value,
          });
        });

        socketDefault.on('receiveMessage', async ({ message }: { message: Message }) => {
          await this.receiveMessage.receiveMessage({
            message,
            messages: this.messages.value,
            participantsAll: this.participantsAll.value,
            member: this.member.value,
            eventType: this.eventType.value,
            islevel: this.islevel.value,
            coHost: this.coHost.value,
            updateMessages: this.updateMessages.bind(this),
            updateShowMessagesBadge: this.updateShowMessagesBadge.bind(this),
          });
        });

        socketDefault.on(
          'meetingTimeRemaining',
          async ({ timeRemaining }: { timeRemaining: number }) => {
            await this.meetingTimeRemaining.meetingTimeRemaining({
              timeRemaining,
              showAlert: this.showAlert.bind(this),
              eventType: this.eventType.value,
            });
          },
        );

        socketDefault.on('meetingStillThere', async () => {
          if (this.suppressConfirmHereForSession) {
            return;
          }

          this.meetingStillThere.meetingStillThere({
            updateIsConfirmHereModalVisible: this.updateIsConfirmHereModalVisible.bind(this),
          });
        });

        socketDefault.on(
          'updateConsumingDomains',
          async ({ domains, alt_domains }: UpdateConsumingDomainsData) => {
            await this.updateConsumingDomains.updateConsumingDomains({
              domains,
              alt_domains,
              apiUserName,
              apiKey: '', // not recommended - use apiToken instead. Use for testing/development only
              apiToken: token,
              parameters: {
                ...this.getAllParams(),
                ...this.mediaSFUFunctions(),
              },
            });
          },
        );

        socketDefault.on(
          'hostRequestResponse',
          ({ requestResponse }: HostRequestResponseData) => {
            this.hostRequestResponse.hostRequestResponse({
              requestResponse,
              showAlert: this.showAlert.bind(this),
              requestList: this.requestList.value,
              updateRequestList: this.updateRequestList.bind(this),
              updateMicAction: this.updateMicAction.bind(this),
              updateVideoAction: this.updateVideoAction.bind(this),
              updateScreenAction: this.updateScreenAction.bind(this),
              updateChatAction: this.updateChatAction.bind(this),
              updateAudioRequestState: this.updateAudioRequestState.bind(this),
              updateVideoRequestState: this.updateVideoRequestState.bind(this),
              updateScreenRequestState: this.updateScreenRequestState.bind(this),
              updateChatRequestState: this.updateChatRequestState.bind(this),
              updateAudioRequestTime: this.updateAudioRequestTime.bind(this),
              updateVideoRequestTime: this.updateVideoRequestTime.bind(this),
              updateScreenRequestTime: this.updateScreenRequestTime.bind(this),
              updateChatRequestTime: this.updateChatRequestTime.bind(this),
              updateRequestIntervalSeconds: this.updateRequestIntervalSeconds.value,
            });
          },
        );

        socketDefault.on('pollUpdated', async (data: PollUpdatedData) => {
          try {
            await this.pollUpdated.pollUpdated({
              data,
              polls: this.polls.value,
              poll: this.poll.value ? this.poll.value : ({} as Poll),
              member: this.member.value,
              islevel: this.islevel.value,
              showAlert: this.showAlert.bind(this),
              updatePolls: this.updatePolls.bind(this),
              updatePoll: this.updatePoll.bind(this),
              updateIsPollModalVisible: this.updateIsPollModalVisible.bind(this),
            });
          } catch {
            /* handle error */
          }
        });

        socketDefault.on('breakoutRoomUpdated', async (data: BreakoutRoomUpdatedData) => {
          try {
            await this.breakoutRoomUpdated.breakoutRoomUpdated({
              data,
              parameters: { ...this.getAllParams(), ...this.mediaSFUFunctions() },
            });
          } catch {
            /* handle error */
          }
        });

        // ── Panelists events ──────────────────────────────────────────────────
        socketDefault.on('panelistsUpdated', async (data: any) => {
          try {
            if (this.panelistsUpdated) {
              await this.panelistsUpdated.panelistsUpdated({
                data,
                updatePanelists: this.updatePanelists.bind(this),
              });
            }
          } catch { /* handle error */ }
        });

        socketDefault.on('panelistFocusChanged', async (data: any) => {
          try {
            if (this.panelistFocusChanged) {
              await this.panelistFocusChanged.panelistFocusChanged({
                data,
                updatePanelistsFocused: this.updatePanelistsFocused.bind(this),
                updateMuteOthersMic: this.updateMuteOthersMic.bind(this),
                updateMuteOthersCamera: this.updateMuteOthersCamera.bind(this),
                updatePanelists: this.updatePanelists.bind(this),
                currentPanelistsFocused: this.panelistsFocused.value,
                currentPanelists: this.panelists.value,
                onScreenChanges: async () => {
                  await this.onScreenChanges.onScreenChanges({
                    changed: true,
                    parameters: { ...this.getAllParams(), ...this.mediaSFUFunctions() },
                  });
                },
              });
            }
          } catch { /* handle error */ }
        });

        const handleControlMedia = async (data: any) => {
          try {
            if (this.receiveControlMedia) {
              await this.receiveControlMedia.receiveControlMedia({
                data,
                showAlert: this.showAlert.bind(this),
                clickAudio: () => {
                  this.clickAudio.clickAudio({
                    parameters: { ...this.getAllParams(), ...this.mediaSFUFunctions() },
                  });
                },
                clickVideo: () => {
                  this.clickVideo.clickVideo({
                    parameters: { ...this.getAllParams(), ...this.mediaSFUFunctions() },
                  });
                },
                audioAlreadyOn: this.audioAlreadyOn.value,
                videoAlreadyOn: this.videoAlreadyOn.value,
              });
            }
          } catch { /* handle error */ }
        };

        socketDefault.on('controlMedia', handleControlMedia);
        socketDefault.on('receiveControlMedia', handleControlMedia);

        socketDefault.on('addedAsPanelist', async (data: any) => {
          try {
            if (this.addedAsPanelist) {
              await this.addedAsPanelist.addedAsPanelist({
                data,
                showAlert: this.showAlert.bind(this),
              });
            }
          } catch { /* handle error */ }
        });

        socketDefault.on('removedFromPanelists', async (data: any) => {
          try {
            if (this.removedFromPanelists) {
              await this.removedFromPanelists.removedFromPanelists({
                data,
                showAlert: this.showAlert.bind(this),
              });
            }
          } catch { /* handle error */ }
        });

        // ── Permissions events ────────────────────────────────────────────────
        socketDefault.on('permissionUpdated', async (data: any) => {
          try {
            if (this.permissionUpdated) {
              await this.permissionUpdated.permissionUpdated({
                data,
                showAlert: this.showAlert.bind(this),
                updateIslevel: this.updateIslevel.bind(this),
              });
            }
          } catch { /* handle error */ }
        });

        socketDefault.on('permissionConfigUpdated', async (data: any) => {
          try {
            if (this.permissionConfigUpdated) {
              await this.permissionConfigUpdated.permissionConfigUpdated({
                data,
                updatePermissionConfig: this.updatePermissionConfig.bind(this),
              });
            }
          } catch { /* handle error */ }
        });

        // ── Translation events ────────────────────────────────────────────────
        if (this.translationReceiveMethods) {
          socketDefault.on('translation:roomConfig', async (data: any) => {
            try {
              await this.translationReceiveMethods!.translationRoomConfig({
                data,
                updateTranslationConfig: this.updateTranslationConfig.bind(this),
                updateTranslationSupported: this.updateTranslationSupported.bind(this),
              });
            } catch { /* handle error */ }
          });

          socketDefault.on('translation:configUpdated', async (data: any) => {
            try {
              await this.translationReceiveMethods!.translationConfigUpdated({
                data,
                updateTranslationConfig: this.updateTranslationConfig.bind(this),
                showAlert: this.showAlert.bind(this),
              });
            } catch { /* handle error */ }
          });

          socketDefault.on('translation:languageSet', async (data: any) => {
            try {
              await this.translationReceiveMethods!.translationLanguageSet({
                data,
                updateMySpokenLanguage: this.updateMySpokenLanguage.bind(this),
                updateMySpokenLanguageEnabled: this.updateMySpokenLanguageEnabled.bind(this),
                showAlert: this.showAlert.bind(this),
              });
            } catch { /* handle error */ }
          });

          socketDefault.on('translation:subscribed', async (data: any) => {
            try {
              const payload = data as {
                speakerId: string;
                language: string;
                producerId?: string;
                originalProducerId?: string;
                channelCreated?: boolean;
              };

              await this.translationReceiveMethods!.translationSubscribed({
                data: {
                  ...payload,
                  channelCreated: payload.channelCreated ?? false,
                },
                updateListenPreferences: this.updateListenPreferences.bind(this),
                updateTranslationProducerMap: this.updateTranslationProducerMap.bind(this),
                startConsumingTranslation: payload.producerId
                  ? async (producerId: string, speakerId: string, language: string) => {
                    await this.startConsumingTranslation(
                      producerId,
                      speakerId,
                      language,
                      payload.originalProducerId,
                      socketDefault,
                    );
                  }
                  : undefined,
                showAlert: this.showAlert.bind(this),
              });
            } catch { /* handle error */ }
          });

          socketDefault.on('translation:unsubscribed', async (data: any) => {
            try {
              await this.translationReceiveMethods!.translationUnsubscribed({
                data,
                updateListenPreferences: this.updateListenPreferences.bind(this),
                stopConsumingTranslation: this.stopConsumingTranslationSelection,
              });
            } catch { /* handle error */ }
          });

          socketDefault.on('translation:producerReady', async (data: any) => {
            try {
              await this.translationReceiveMethods!.translationProducerReady({
                data,
                updateTranslationProducerMap: this.updateTranslationProducerMap.bind(this),
                startConsumingTranslation: this.startConsumingTranslation,
                pauseOriginalProducer: async (originalProducerId: string) => {
                  await this.pauseOriginalTranslationProducer(originalProducerId, data?.speakerId);
                },
              });
            } catch { /* handle error */ }
          });

          socketDefault.on('translation:producerClosed', async (data: any) => {
            try {
              await this.translationReceiveMethods!.translationProducerClosed({
                data,
                updateTranslationProducerMap: this.updateTranslationProducerMap.bind(this),
                stopConsumingTranslation: this.stopConsumingTranslationProducer,
                resumeOriginalProducer: async (speakerId: string) => {
                  const originalProducerId = this.resolveOriginalProducerIdForSpeaker(speakerId);
                  if (!originalProducerId) {
                    return;
                  }

                  await this.resumeOriginalTranslationProducer(originalProducerId, speakerId);
                },
                showAlert: this.showAlert.bind(this),
              });
            } catch { /* handle error */ }
          });

          socketDefault.on('translation:channelsAvailable', async (data: any) => {
            try {
              await this.translationReceiveMethods!.translationChannelsAvailable({
                data,
                updateAvailableTranslationChannels:
                  this.updateAvailableTranslationChannels.bind(this),
                myDefaultListenLanguage: this.myDefaultListenLanguage.value,
                socket: socketDefault,
                roomName: this.roomName.value,
              });
            } catch { /* handle error */ }
          });

          socketDefault.on('translation:memberState', async (data: any) => {
            try {
              await this.translationReceiveMethods!.translationMemberState({
                data,
                updateParticipantTranslationState:
                  this.updateParticipantTranslationState.bind(this),
              });
            } catch { /* handle error */ }
          });

          socketDefault.on('translation:error', async (data: any) => {
            try {
              await this.translationReceiveMethods!.translationError({ data, showAlert: this.showAlert.bind(this) });
            } catch { /* handle error */ }
          });

          socketDefault.on('translation:transcript', async (data: any) => {
            try {
              await this.translationReceiveMethods!.translationTranscript({
                data,
                onTranscriptReceived: (transcript: TranslationTranscriptData) => {
                  const subtitle = createLiveSubtitle({
                    text: transcript.translatedText || transcript.originalText || '',
                    language: transcript.language,
                    speakerId: transcript.speakerId,
                    speakerName: transcript.speakerName,
                  });

                  const next = new Map(this.liveSubtitleService.getLiveSubtitles());
                  if (transcript.speakerId) {
                    next.set(transcript.speakerId, subtitle);
                  }
                  if (transcript.speakerName) {
                    next.set(transcript.speakerName, subtitle);
                  }
                  this.liveSubtitleService.setLiveSubtitles(next);

                  const delay = Math.max(100, subtitle.expiresAt - Date.now() + 100);
                  setTimeout(() => {
                    this.cleanupExpiredLiveSubtitles();
                  }, delay);
                },
              });
            } catch { /* handle error */ }
          });

          socketDefault.on('translation:speakerOutputChanged', async (data: any) => {
            try {
              await this.translationReceiveMethods!.translationSpeakerOutputChanged({
                data,
                pauseOriginalProducer: this.pauseOriginalTranslationProducer,
                resumeOriginalProducer: this.resumeOriginalTranslationProducer,
                stopConsumingTranslationForSpeaker:
                  this.stopConsumingTranslationForSpeaker,
                updateSpeakerTranslationState:
                  this.updateSpeakerTranslationState.bind(this),
                showAlert: this.showAlert.bind(this),
              });
            } catch { /* handle error */ }
          });

          socketDefault.on('translation:speakerDisabled', async (data: any) => {
            try {
              if (data?.speakerId && data?.originalProducerId) {
                await this.translationReceiveMethods!.translationSpeakerOutputChanged({
                  data: {
                    speakerId: data.speakerId,
                    speakerName: data?.speakerName || '',
                    inputLanguage: data?.inputLanguage || '',
                    outputLanguage: null,
                    originalProducerId: data.originalProducerId,
                    enabled: false,
                  },
                });
              }
            } catch { /* handle error */ }
          });
        }

      }

      if (skipSockets) {
        // Remove specific event listeners from socketDefault and socketAlt
        const events = [
          'roomRecordParams',
          'startRecords',
          'reInitiateRecording',
          'RecordingNotice',
          'timeLeftRecording',
          'stoppedRecording',
        ];
        events.forEach((event) => {
          socketDefault.off(event);
          socketAlt.off(event);
        });
      }

      socketAlt.on(
        'roomRecordParams',
        async ({ recordParams }: { recordParams: RecordParams }) => {
          this.roomRecordParams.roomRecordParams({
            recordParams,
            parameters: { ...this.getAllParams(), ...this.mediaSFUFunctions() },
          });
        },
      );

      socketAlt.on('startRecords', async () => {
        await this.startRecords.startRecords({
          roomName: this.roomName.value,
          member: this.member.value,
          socket: socketAlt,
        });
      });

      socketAlt.on('reInitiateRecording', async () => {
        await this.reInitiateRecording.reInitiateRecording({
          roomName: this.roomName.value,
          member: this.member.value,
          socket: socketAlt,
          adminRestrictSetting: this.adminRestrictSetting.value,
        });
      });

      socketAlt.on(
        'RecordingNotice',
        async ({ state, userRecordingParam, pauseCount, timeDone }: RecordingNoticeData) => {
          await this.recordingNotice.RecordingNotice({
            state,
            userRecordingParam,
            pauseCount,
            timeDone,
            parameters: { ...this.getAllParams(), ...this.mediaSFUFunctions() },
          });
        },
      );

      socketAlt.on('timeLeftRecording', async ({ timeLeft }: { timeLeft: number }) => {
        this.timeLeftRecording.timeLeftRecording({
          timeLeft,
          showAlert: this.showAlert.bind(this),
        });
      });

      socketAlt.on(
        'stoppedRecording',
        async ({ state, reason }: { state: string; reason: string }) => {
          await this.stoppedRecording.stoppedRecording({
            state,
            reason,
            showAlert: this.showAlert.bind(this),
          });
        },
      );

      if (this.localLink !== "" && socketDefault && !skipSockets) {
        await this.join_Room({
          socket: socketDefault,
          roomName: this.roomName.value,
          islevel: this.islevel.value,
          member: this.member.value,
          sec: token,
          apiUserName: apiUserName,
          isLocal: true,
        });
      }

      // Check if localSocket has changed
      const localChanged =
        this.localSocket!.value && this.localSocket!.value.id && this.localSocket!.value.id !== socketAlt.id;


      if (!skipSockets && localChanged) {
        // Re-call connect_Socket with skipSockets = true
        await this.connect_Socket(apiUserName, token, true);
        await sleep({ ms: 1000 })
        this.updateIsLoadingModalVisible(false);
        return socketDefault;
      } else {
        if (this.link.value !== '' && this.link.value.includes('mediasfu.com')) {
          // Token might be different for local room
          const token = this.apiToken.value;
          await this.join_Room({
            socket:
              this.connectMediaSFU && socketAlt && socketAlt.id ? socketAlt : socketDefault,
            roomName: this.roomName.value,
            islevel: this.islevel.value,
            member: this.member.value,
            sec: token,
            apiUserName: apiUserName,
          });
        }

        await this.receiveRoomMessages.receiveRoomMessages({
          socket: socketDefault,
          roomName: this.roomName.value,
          updateMessages: this.updateMessages.bind(this),
        });

        if (!skipSockets) {
          await this.prepopulateUserMedia.prepopulateUserMedia({
            name: this.hostLabel.value,
            parameters: { ...this.getAllParams(), ...this.mediaSFUFunctions() },
          });
        }

        return socketDefault;
      }
    } else {
      return null;
    }
  }
}
