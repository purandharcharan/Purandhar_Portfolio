import {sitePath} from '../../path'
const labels={
  0:'Home with sports, groups and upcoming games',
  3:'Earlier slate card with countdown and game count',
  4:'Revised slate with team jerseys and game count',
  7:'List of contests for Australia versus England',
  8:'No matching contests and controls to adjust filters',
  9:'Original contest card with abbreviated entry rules',
  10:'Revised contest card before entering',
  11:'Revised contest card after one entry',
  13:'Standard contest with a field of entrants',
  14:'Head-to-head contest with one open place',
  15:'Selecting a cricket captain and vice-captain',
  16:'Lineup review and entry price',
  17:'Balance shortfall and payment options',
  18:'Confirmation with the submitted team',
  20:'First deposit with a matching bonus',
  21:'Returning player deposit with a saved payment method',
  22:'Withdrawal amount and available balance',
  23:'Choosing a withdrawal method',
  25:'Private group invitation with code and QR',
  26:'Group and inviter details before accepting',
  27:'Active contests within a group',
  29:'Reviewing a private contest before publishing',
  31:'Survivor pool with weekly picks'
}
export function Screens({ids,hero=false,cards=false}){
  return <div className={hero?'shots':cards?'rCards':'rScreens'}>
    {ids.map(id=><a key={id} href={sitePath('/projects/runtiva/'+id+'.webp')} target="_blank" rel="noopener noreferrer">
      <img alt={labels[id]} loading={hero?'eager':'lazy'} src={sitePath('/projects/runtiva/'+id+'.webp')}/>
      {!hero&&<span>{labels[id]}</span>}
    </a>)}
  </div>
}
export function runtivaSections(benchmark,link,comparison){
 return [
  'A fan can play a single match, choose players across several games or run a private contest with friends. I led UX and UI design for Runtiva across the mobile app, website and operations dashboards, working with product and engineering at BigTapp Analytics. The product grew from a cricket-focused experience for India into a multi-sport platform for the US. That change affected everything from team selection to how a player enters a paid contest.',
  'I used a shared set of components for contests, lineups and payments. That let the interface keep the entry fee and the next action in familiar places while individual sports introduced different scoring rules.',
  <>A single football matchup fits neatly on a card. A slate can contain ten games. Listing every team would make it difficult to scan the next contest, but a game count alone gives little sense of who is playing.<Screens ids={[3,4]} cards/></>,
  'The team mapped the route from choosing a sport to withdrawing a balance. Product and compliance reviews covered situations such as a first deposit, a returning player, an incomplete identity check and an entry that could no longer proceed. Prototypes let the team walk through these paths before engineering handoff.',
  <>Early feedback showed that players had trouble interpreting the entry limit and recognizing a guaranteed contest. A badge could describe the rules while leaving a returning player unsure whether they could enter again.<Screens ids={[9]} cards/></>,
  <>The contest has two different counts. One tells me how crowded the field is. The other tells me how many entries I have used. Separating those numbers makes the second visit to a contest easier to understand.<Screens ids={[10,11]} cards/></>,
  'Before committing to a paid entry, a player should know which team they are submitting, the amount due and whether another entry is allowed. After confirmation, they should be able to recognize the team they just entered.',
  <>In a standard contest the total field matters. In a head-to-head game the immediate question is whether an opponent has joined. The second layout uses the space normally occupied by the field count to show the two sides of the matchup.<Screens ids={[13,14]}/></>,
  <table><tbody><tr><th><a href={link}>{benchmark} ↗</a></th><td>{comparison}</td></tr><tr><th>Runtiva</th><td>Players choose a game or slate first. Inside that selection, filters narrow the available contests. An empty result offers a way to clear the filters without choosing the game again.</td></tr></tbody></table>,
  <ol className="journey">{['Choose a game or slate','Compare entry rules','Build a lineup','Verify and pay','Track the competition','Review available winnings'].map((step,i)=><li key={step}><small>0{i+1}</small>{step}</li>)}</ol>,
  <>Private play starts with a recognizable invitation. The recipient sees the group and inviter before deciding to join. Inside the group, an organizer can review the fee, number of places and contest rules before publishing. First the organizer chooses games, then sets the format, entry price and capacity. The last step shows the payout breakdown. Organizers can rotate invitation codes or temporarily close a group to new members.<Screens ids={[25,26,27,29]}/></>,
  <>The amount on the entry button sets the expectation. For a paid contest, the player completes any required verification. If the balance falls short, the payment sheet shows the difference and keeps the lineup in context. The confirmation then shows the submitted team. The player can start with free contests and complete identity checks when choosing paid play. Keeping the payment sheet over the lineup avoids a trip to the wallet and a second search for the same contest.<Screens ids={[16,17,18]}/></>,
  <>The feedback on the original card led to a more explicit entry counter. A follow-up task would check whether someone can interpret it without opening the rules.<blockquote>You have entered once. How many more teams can you submit, and what would another entry cost?</blockquote></>,
  <div className="wire"><small>Reconstructed card layout</small><h4>Contest name and format</h4><div>Prize pool · Entry fee</div><div>Places filled · Your entries</div><strong>Review team →</strong></div>,
  'The earlier slate placed the countdown and game count near the title. It saved space but gave a ten-game slate much the same silhouette as a single fixture. In a fast scroll, the difference depended on reading a small label.',
  <>The revised slate keeps the prize and start time in consistent positions and groups jerseys beside the game count. Sport filters narrow the schedule. Format tags keep Classic and Booster visible in the same feed, so a player can compare them without switching tabs. Filtering then works within that selection.<Screens ids={[7,8]}/></>,
  <>The wallet changes with the player’s history. On a first deposit, the screen explains the bonus. On return, the saved payment method takes priority. The withdrawal view identifies the amount that can be taken out and offers a separate choice of destination. A card used for deposits remains visible but disabled for withdrawals. A short explanation points the player toward a bank transfer.<Screens ids={[20,21,22,23]}/><JourneyDetails/></>,
  <>The design work covered public contests, private groups, Survivor pools and wallet flows across multiple sports. The revised card makes a player’s remaining entries visible before they pay. To evaluate that change, I’d measure how often players correctly identify their remaining entries and how many complete verification on their first attempt.</>
 ]
}

function JourneyDetails(){
  return <div className="journeyDetails">
    <h3>One team builder, different scoring rules</h3>
    <p>For a single fixture, the roster comes from two teams. A multi-game lineup draws from a wider pool. Both start with player selection. Cricket adds a captain who earns double points and a vice-captain who earns one and a half times the usual score. Booster contests introduce their own multiplier choices.</p>
    <Screens ids={[15,31]}/>
    <h3>What happens after entry?</h3>
    <p>Before a game starts, the contest card distinguishes an unfinished lineup from one ready to edit. Once play begins, following the score takes priority. On a slate, some games may have started while later picks can still change. Showing each lock separately makes those remaining choices visible.</p>
    <h3>When a contest falls short</h3>
    <p>A prize label alone leaves a question unanswered. What if too few people enter? The information beside the prize explains whether the contest will run and how a cancellation affects the entry payment. A free game uses a participation label instead of suggesting a cash prize.</p>
    <h3>How much cash is needed?</h3>
    <p>In the illustrated payment flow, bonus credit can cover up to a fifth of an entry. On a $10 entry, that leaves at least $8 in cash. The payment sheet shows the outstanding cash amount even when the combined wallet balance looks sufficient.</p>
    <h3>Designing for trust</h3>
    <p>Teal draws attention to the main action. Amber marks a prize or a pending decision, red flags an error and violet identifies Survivor pools. Using the same meanings in light and dark themes helps players read a change in status consistently.</p>
    <p>Withdrawal screens explain processing times and separate available cash from restricted bonus credit. A player who chooses a break can see the remaining time on the home screen. Age and location checks apply at the point of contest eligibility, independently of accepting a group invitation.</p>
  </div>
}
