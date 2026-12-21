import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Trophy, Users, Calendar, ArrowLeftRight, Award, History,
  Play, FastForward, SkipForward, Settings, Download, Upload,
  RotateCcw, Shield, Flame, TrendingUp, TrendingDown, Check,
  X, ChevronRight, Briefcase, Star, AlertTriangle, Search,
  Sliders, Sparkles, Crown, Activity, Layers
} from 'lucide-react';

// ============================================================================
// CONSTANTS & INITIAL NBA-INSPIRED LEAGUE DATA
// ============================================================================
const SALARY_CAP = 140.0; // $140M Hard Cap
const MIN_ROSTER_SIZE = 10;
const STORAGE_KEY = 'hardwood_dynasty_save_v1';

const FIRST_NAMES = [
  'Jalen', 'Marcus', 'Devin', 'Tyrese', 'Cade', 'Paolo', 'Anthony', 'Shai',
  'Luka', 'Nikola', 'Giannis', 'Jayson', 'Jaylen', 'Joel', 'Stephen', 'LeBron',
  'Kevin', 'Kawhi', 'Jimmy', 'Bam', 'Donovan', 'Darius', 'Evan', 'Jarrett',
  'Trae', 'Dejounte', 'LaMelo', 'Brandon', 'Miles', 'Scottie', 'RJ', 'Immanuel',
  'Victor', 'Chet', 'Alperen', 'Amen', 'Ausar', 'Scoot', 'Shaedon', 'Anfernee',
  'Zion', 'Trey', 'Herb', 'Ja', 'Desmond', 'Jaren', 'Domantas', 'DeAaron',
  'Keegan', 'Lauri', 'Keyonte', 'Walker', 'Franz', 'Jalen', 'Wendell', 'Cole',
  'Mikal', 'OG', 'Julius', 'Josh', 'Donte', 'Karl', 'Rudy', 'Naz', 'Mike',
  'Jamal', 'Aaron', 'Michael', 'Austin', 'Rui', 'Derrick', 'Kristaps', 'Jrue',
  'Cam', 'Nic', 'Deni', 'Bilal', 'Jordan', 'Kyle', 'Coby', 'Ayo', 'Matas',
  'Reed', 'Stephon', 'Zaccharie', 'Alex', 'Dalton', 'Jared', 'Zach', 'KelEl'
];

const LAST_NAMES = [
  'Tatum', 'Brown', 'Edwards', 'Gilgeous', 'Doncic', 'Jokic', 'Antetokounmpo',
  'Embiid', 'Curry', 'James', 'Durant', 'Booker', 'Haliburton', 'Brunson',
  'Mitchell', 'Morant', 'Wembanyama', 'Holmgren', 'Banchero', 'Wagner',
  'Cunningham', 'Barnes', 'Ball', 'Young', 'Fox', 'Sabonis', 'Sengun',
  'Williamson', 'Ingram', 'Davis', 'Adebayo', 'Butler', 'Leonard', 'George',
  'Harden', 'Irving', 'Lillard', 'Maxey', 'Mobley', 'Garland', 'Allen',
  'Bridges', 'Anunoby', 'Towns', 'Gobert', 'Murray', 'Porter', 'Gordon',
  'White', 'Holiday', 'Porzingis', 'Herro', 'Markkanen', 'Bane', 'Jackson',
  'Green', 'Smith', 'Thompson', 'Henderson', 'Sharpe', 'Simons', 'Kuminga',
  'Reaves', 'Vassell', 'Castle', 'Sarr', 'Risacher', 'Sheppard', 'Knecht',
  'McCain', 'Edey', 'Ware', 'Buzelis', 'Coulibaly', 'Avdija', 'Kuzma', 'Poole',
  'Thomas', 'Claxton', 'Giddey', 'Dosunmu', 'Quickley', 'Barrett', 'Miller'
];

// ============================================================================
// MASTER ROSTERS — EDIT ALL 30 TEAMS & ALL 300 PLAYERS DIRECTLY HERE!
// ============================================================================
// Both Standard Mode and Year 1 Fantasy Draft load directly from this array.
// Player Tuple Format:
//   [Name, Pos, Age, OVR, POT, SalaryInMillions, ContractYears]
// Example:
//   ['Marcus Vance', 'PG', 25, 88, 91, 32.5, 4]
// ============================================================================
const MASTER_ROSTERS = [
  // ======================== EASTERN CONFERENCE ========================
  {
    id: 'BOS', abbr: 'BOS', city: 'Boston', name: 'Shamrocks', conf: 'East', color: '#10b981', exp: 'Contender',
    roster: [
      ['Derrick White', 'PG', 30, 84, 84, 21.0, 4],
      ['Jaylen Brown', 'SG', 27, 90, 91, 34.0, 4],
      ['Jayson Tatum', 'SF', 26, 94, 96, 36.5, 4],
      ['Al Horford', 'PF', 38, 77, 77, 8.5, 1],
      ['Kristaps Porzingis', 'C', 29, 85, 85, 22.0, 2],
      ['Payton Pritchard', 'PG', 26, 78, 81, 6.0, 3],
      ['Sam Hauser', 'SG', 26, 75, 77, 3.5, 2],
      ['Jrue Holiday', 'SF', 34, 80, 80, 3.0, 2],
      ['Xavier Tillman', 'PF', 25, 73, 76, 2.0, 2],
      ['Luke Kornet', 'C', 29, 73, 73, 1.5, 1],
    ]
  },
  {
    id: 'NYK', abbr: 'NYK', city: 'New York', name: 'Empires', conf: 'East', color: '#f97316', exp: 'Contender',
    roster: [
      ['Jalen Brunson', 'PG', 28, 92, 93, 30.0, 4],
      ['Mikal Bridges', 'SG', 28, 84, 85, 21.0, 2],
      ['OG Anunoby', 'SF', 27, 84, 85, 24.0, 4],
      ['Josh Hart', 'PF', 29, 80, 80, 14.0, 3],
      ['Karl-Anthony Towns', 'C', 28, 89, 90, 33.0, 4],
      ['Miles McBride', 'PG', 24, 76, 81, 4.5, 3],
      ['Cameron Payne', 'SG', 30, 74, 74, 2.5, 1],
      ['Landry Shamet', 'SF', 27, 73, 74, 2.0, 1],
      ['Precious Achiuwa', 'PF', 25, 75, 78, 3.5, 1],
      ['Mitchell Robinson', 'C', 26, 78, 80, 3.5, 2],
    ]
  },
  {
    id: 'CLE', abbr: 'CLE', city: 'Cleveland', name: 'Lancers', conf: 'East', color: '#dc2626', exp: 'Contender',
    roster: [
      ['Darius Garland', 'PG', 24, 86, 90, 27.0, 4],
      ['Donovan Mitchell', 'SG', 28, 92, 93, 33.0, 3],
      ['Max Strus', 'SF', 28, 78, 79, 13.0, 3],
      ['Evan Mobley', 'PF', 23, 88, 94, 18.0, 4],
      ['Jarrett Allen', 'C', 26, 84, 86, 19.0, 3],
      ['Ty Jerome', 'PG', 27, 76, 78, 3.0, 1],
      ['Caris LeVert', 'SG', 30, 78, 78, 12.0, 1],
      ['Isaac Okoro', 'SF', 23, 76, 81, 6.0, 3],
      ['Georges Niang', 'PF', 31, 74, 74, 4.0, 2],
      ['Dean Wade', 'C', 27, 74, 75, 3.0, 2],
    ]
  },
  {
    id: 'MIL', abbr: 'MIL', city: 'Milwaukee', name: 'Stags', conf: 'East', color: '#059669', exp: 'Contender',
    roster: [
      ['Damian Lillard', 'PG', 34, 88, 88, 35.0, 3],
      ['Gary Trent Jr.', 'SG', 25, 77, 80, 4.0, 1],
      ['Khris Middleton', 'SF', 33, 81, 81, 21.0, 2],
      ['Giannis Antetokounmpo', 'PF', 29, 96, 96, 40.0, 4],
      ['Brook Lopez', 'C', 36, 79, 79, 15.0, 1],
      ['Delon Wright', 'PG', 32, 74, 74, 2.5, 1],
      ['Pat Connaughton', 'SG', 31, 73, 73, 5.0, 2],
      ['Taurean Prince', 'SF', 30, 75, 75, 3.0, 1],
      ['Bobby Portis', 'PF', 29, 80, 80, 9.5, 2],
      ['Liam Robbins', 'C', 25, 71, 74, 1.5, 1],
    ]
  },
  {
    id: 'PHI', abbr: 'PHI', city: 'Philadelphia', name: 'Founders', conf: 'East', color: '#2563eb', exp: 'Contender',
    roster: [
      ['Tyrese Maxey', 'PG', 23, 89, 93, 28.0, 4],
      ['Kelly Oubre Jr.', 'SG', 28, 78, 79, 7.5, 2],
      ['Paul George', 'SF', 34, 86, 86, 33.0, 4],
      ['Caleb Martin', 'PF', 29, 78, 79, 8.0, 4],
      ['Joel Embiid', 'C', 30, 94, 94, 39.0, 4],
      ['Kyle Lowry', 'PG', 38, 73, 73, 2.5, 1],
      ['Jared McCain', 'SG', 20, 77, 86, 4.0, 4],
      ['Eric Gordon', 'SF', 35, 73, 73, 2.5, 1],
      ['Guerschon Yabusele', 'PF', 28, 76, 78, 2.5, 1],
      ['Andre Drummond', 'C', 31, 76, 76, 5.0, 2],
    ]
  },
  {
    id: 'ORL', abbr: 'ORL', city: 'Orlando', name: 'Mystics', conf: 'East', color: '#0284c7', exp: 'Playoffs',
    roster: [
      ['Jalen Suggs', 'PG', 23, 82, 87, 15.0, 4],
      ['Kentavious Caldwell-Pope', 'SG', 31, 79, 79, 18.0, 3],
      ['Franz Wagner', 'SF', 23, 87, 92, 18.0, 4],
      ['Paolo Banchero', 'PF', 21, 89, 95, 14.0, 2],
      ['Wendell Carter Jr.', 'C', 25, 80, 83, 14.0, 3],
      ['Cole Anthony', 'PG', 24, 77, 81, 11.0, 3],
      ['Anthony Black', 'SG', 20, 75, 84, 7.5, 3],
      ['Jonathan Isaac', 'SF', 27, 79, 81, 15.0, 4],
      ['Moritz Wagner', 'PF', 27, 77, 78, 8.5, 2],
      ['Goga Bitadze', 'C', 25, 76, 79, 7.0, 3],
    ]
  },
  {
    id: 'IND', abbr: 'IND', city: 'Indiana', name: 'Racers', conf: 'East', color: '#eab308', exp: 'Playoffs',
    roster: [
      ['Tyrese Haliburton', 'PG', 24, 89, 93, 30.0, 4],
      ['Andrew Nembhard', 'SG', 24, 79, 84, 12.0, 3],
      ['Aaron Nesmith', 'SF', 25, 78, 82, 11.0, 3],
      ['Pascal Siakam', 'PF', 30, 86, 86, 31.0, 4],
      ['Myles Turner', 'C', 28, 82, 83, 19.0, 1],
      ['T.J. McConnell', 'PG', 32, 78, 78, 9.0, 3],
      ['Bennedict Mathurin', 'SG', 22, 80, 87, 7.5, 2],
      ['Ben Sheppard', 'SF', 23, 74, 79, 3.0, 3],
      ['Obi Toppin', 'PF', 26, 78, 81, 11.0, 4],
      ['Isaiah Jackson', 'C', 22, 74, 80, 3.5, 1],
    ]
  },
  {
    id: 'MIA', abbr: 'MIA', city: 'Miami', name: 'Blaze', conf: 'East', color: '#e11d48', exp: 'Playoffs',
    roster: [
      ['Terry Rozier', 'PG', 30, 79, 79, 19.0, 2],
      ['Tyler Herro', 'SG', 24, 84, 87, 24.0, 3],
      ['Jimmy Butler', 'SF', 35, 86, 86, 32.0, 2],
      ['Nikola Jovic', 'PF', 21, 76, 84, 3.5, 2],
      ['Bam Adebayo', 'C', 27, 88, 89, 31.0, 4],
      ['Alec Burks', 'PG', 33, 74, 74, 2.5, 1],
      ['Duncan Robinson', 'SG', 30, 76, 76, 13.0, 2],
      ['Jaime Jaquez Jr.', 'SF', 23, 79, 85, 4.0, 3],
      ['Haywood Highsmith', 'PF', 27, 75, 77, 4.5, 2],
      ['KelEl Ware', 'C', 20, 75, 85, 4.0, 4],
    ]
  },
  {
    id: 'ATL', abbr: 'ATL', city: 'Atlanta', name: 'Talons', conf: 'East', color: '#ef4444', exp: 'Playoffs',
    roster: [
      ['Trae Young', 'PG', 26, 89, 91, 33.0, 3],
      ['Dyson Daniels', 'SG', 21, 79, 86, 6.0, 2],
      ['Zaccharie Risacher', 'SF', 19, 77, 88, 11.0, 4],
      ['Jalen Johnson', 'PF', 22, 84, 90, 16.0, 4],
      ['Clint Capela', 'C', 30, 79, 79, 17.0, 1],
      ['Kobe Bufkin', 'PG', 21, 73, 81, 4.0, 3],
      ['Bogdan Bogdanovic', 'SG', 32, 79, 79, 14.0, 3],
      ['DeAndre Hunter', 'SF', 26, 79, 81, 16.0, 3],
      ['Larry Nance Jr.', 'PF', 31, 75, 75, 8.0, 1],
      ['Onyeka Okongwu', 'C', 23, 79, 84, 12.0, 4],
    ]
  },
  {
    id: 'CHI', abbr: 'CHI', city: 'Chicago', name: 'Stampede', conf: 'East', color: '#b91c1c', exp: 'Rebuild',
    roster: [
      ['Josh Giddey', 'PG', 22, 80, 86, 9.0, 1],
      ['Coby White', 'SG', 24, 82, 86, 12.0, 2],
      ['Zach LaVine', 'SF', 29, 84, 84, 32.0, 3],
      ['Patrick Williams', 'PF', 23, 76, 82, 16.0, 4],
      ['Nikola Vucevic', 'C', 34, 80, 80, 17.0, 2],
      ['Lonzo Ball', 'PG', 27, 76, 78, 16.0, 1],
      ['Ayo Dosunmu', 'SG', 24, 78, 82, 7.0, 2],
      ['Matas Buzelis', 'SF', 20, 75, 86, 5.5, 4],
      ['Julian Phillips', 'PF', 21, 72, 79, 2.0, 3],
      ['Jalen Smith', 'C', 24, 76, 80, 8.0, 3],
    ]
  },
  {
    id: 'TOR', abbr: 'TOR', city: 'Toronto', name: 'Rex', conf: 'East', color: '#991b1b', exp: 'Rebuild',
    roster: [
      ['Immanuel Quickley', 'PG', 25, 82, 86, 24.0, 4],
      ['Gradey Dick', 'SG', 20, 77, 85, 5.0, 3],
      ['RJ Barrett', 'SF', 24, 83, 86, 23.0, 3],
      ['Scottie Barnes', 'PF', 23, 87, 93, 20.0, 4],
      ['Jakob Poeltl', 'C', 29, 81, 81, 17.0, 3],
      ['Davion Mitchell', 'PG', 26, 75, 78, 6.0, 1],
      ['Bruce Brown', 'SG', 28, 76, 76, 16.0, 1],
      ['Ochai Agbaji', 'SF', 24, 75, 80, 4.5, 2],
      ['Kelly Olynyk', 'PF', 33, 76, 76, 11.0, 2],
      ['Chris Boucher', 'C', 31, 75, 75, 9.0, 1],
    ]
  },
  {
    id: 'DET', abbr: 'DET', city: 'Detroit', name: 'Engines', conf: 'East', color: '#1d4ed8', exp: 'Rebuild',
    roster: [
      ['Cade Cunningham', 'PG', 23, 86, 92, 22.0, 4],
      ['Jaden Ivey', 'SG', 22, 81, 87, 9.0, 2],
      ['Ausar Thompson', 'SF', 21, 78, 88, 8.0, 3],
      ['Tobias Harris', 'PF', 32, 79, 79, 22.0, 2],
      ['Jalen Duren', 'C', 20, 80, 88, 6.5, 2],
      ['Marcus Sasser', 'PG', 24, 74, 79, 3.0, 3],
      ['Malik Beasley', 'SG', 27, 77, 77, 6.0, 1],
      ['Tim Hardaway Jr.', 'SF', 32, 76, 76, 14.0, 1],
      ['Simone Fontecchio', 'PF', 28, 76, 78, 7.5, 2],
      ['Isaiah Stewart', 'C', 23, 77, 81, 13.0, 4],
    ]
  },
  {
    id: 'CHA', abbr: 'CHA', city: 'Charlotte', name: 'Swarm', conf: 'East', color: '#06b6d4', exp: 'Rebuild',
    roster: [
      ['LaMelo Ball', 'PG', 23, 88, 93, 29.0, 4],
      ['Josh Green', 'SG', 23, 76, 81, 12.0, 3],
      ['Brandon Miller', 'SF', 21, 83, 90, 11.0, 3],
      ['Miles Bridges', 'PF', 26, 81, 83, 21.0, 3],
      ['Mark Williams', 'C', 22, 79, 86, 5.0, 2],
      ['Tre Mann', 'PG', 23, 77, 82, 5.0, 1],
      ['Vasilije Micic', 'SG', 30, 74, 74, 7.5, 2],
      ['Cody Martin', 'SF', 29, 74, 75, 8.0, 2],
      ['Grant Williams', 'PF', 25, 76, 79, 12.0, 3],
      ['Nick Richards', 'C', 26, 75, 78, 5.0, 2],
    ]
  },
  {
    id: 'BKN', abbr: 'BKN', city: 'Brooklyn', name: 'Bridges', conf: 'East', color: '#71717a', exp: 'Rebuild',
    roster: [
      ['Dennis Schroder', 'PG', 31, 79, 79, 12.0, 1],
      ['Cam Thomas', 'SG', 23, 82, 87, 10.0, 1],
      ['Cam Johnson', 'SF', 28, 80, 81, 20.0, 3],
      ['Dorian Finney-Smith', 'PF', 31, 77, 77, 13.0, 2],
      ['Nic Claxton', 'C', 25, 81, 84, 21.0, 4],
      ['Ben Simmons', 'PG', 28, 76, 78, 25.0, 1],
      ['Shake Milton', 'SG', 28, 73, 74, 3.0, 2],
      ['Ziaire Williams', 'SF', 23, 74, 80, 5.5, 1],
      ['Noah Clowney', 'PF', 20, 74, 83, 3.5, 3],
      ['DayRon Sharpe', 'C', 22, 75, 80, 4.0, 1],
    ]
  },
  {
    id: 'WAS', abbr: 'WAS', city: 'Washington', name: 'Monuments', conf: 'East', color: '#3b82f6', exp: 'Rebuild',
    roster: [
      ['Jordan Poole', 'PG', 25, 80, 83, 25.0, 3],
      ['Malcolm Brogdon', 'SG', 31, 78, 78, 18.0, 1],
      ['Bilal Coulibaly', 'SF', 20, 78, 87, 7.0, 3],
      ['Kyle Kuzma', 'PF', 29, 80, 80, 21.0, 3],
      ['Alex Sarr', 'C', 19, 77, 89, 11.0, 4],
      ['Carlton Carrington', 'PG', 19, 74, 84, 4.5, 4],
      ['Corey Kispert', 'SG', 25, 77, 80, 11.0, 4],
      ['Kyshawn George', 'SF', 20, 73, 82, 3.5, 4],
      ['Saddiq Bey', 'PF', 25, 76, 79, 6.0, 3],
      ['Jonas Valanciunas', 'C', 32, 78, 78, 10.0, 3],
    ]
  },

  // ======================== WESTERN CONFERENCE ========================
  {
    id: 'OKC', abbr: 'OKC', city: 'Oklahoma City', name: 'Storm', conf: 'West', color: '#0ea5e9', exp: 'Contender',
    roster: [
      ['Shai Gilgeous-Alexander', 'PG', 26, 96, 97, 34.0, 3],
      ['Alex Caruso', 'SG', 30, 81, 81, 10.0, 1],
      ['Luguentz Dort', 'SF', 25, 80, 82, 16.0, 3],
      ['Jalen Williams', 'PF', 23, 87, 92, 10.0, 2],
      ['Chet Holmgren', 'C', 22, 89, 95, 11.0, 2],
      ['Cason Wallace', 'PG', 20, 77, 85, 5.5, 3],
      ['Isaiah Joe', 'SG', 25, 77, 80, 11.0, 4],
      ['Aaron Wiggins', 'SF', 25, 77, 80, 9.0, 4],
      ['Kenrich Williams', 'PF', 29, 74, 74, 6.5, 2],
      ['Isaiah Hartenstein', 'C', 26, 82, 84, 24.0, 3],
    ]
  },
  {
    id: 'DEN', abbr: 'DEN', city: 'Denver', name: 'Peaks', conf: 'West', color: '#f59e0b', exp: 'Contender',
    roster: [
      ['Jamal Murray', 'PG', 27, 86, 87, 32.0, 4],
      ['Christian Braun', 'SG', 23, 78, 83, 4.0, 2],
      ['Michael Porter Jr.', 'SF', 26, 83, 85, 28.0, 3],
      ['Aaron Gordon', 'PF', 29, 83, 83, 21.0, 4],
      ['Nikola Jokic', 'C', 29, 97, 97, 41.0, 4],
      ['Russell Westbrook', 'PG', 35, 76, 76, 3.5, 2],
      ['Julian Strawther', 'SG', 22, 74, 81, 2.5, 3],
      ['Peyton Watson', 'SF', 22, 75, 82, 2.5, 2],
      ['Dario Saric', 'PF', 30, 73, 73, 2.0, 2],
      ['DeAndre Jordan', 'C', 36, 71, 71, 1.5, 1],
    ]
  },
  {
    id: 'DAL', abbr: 'DAL', city: 'Dallas', name: 'Mustangs', conf: 'West', color: '#2563eb', exp: 'Contender',
    roster: [
      ['Luka Doncic', 'PG', 25, 96, 98, 38.0, 3],
      ['Kyrie Irving', 'SG', 32, 89, 89, 32.0, 2],
      ['Klay Thompson', 'SF', 34, 80, 80, 15.0, 3],
      ['P.J. Washington', 'PF', 26, 80, 82, 14.0, 2],
      ['Dereck Lively II', 'C', 20, 81, 89, 5.5, 3],
      ['Spencer Dinwiddie', 'PG', 31, 75, 75, 3.0, 1],
      ['Quentin Grimes', 'SG', 24, 76, 80, 4.5, 1],
      ['Naji Marshall', 'SF', 26, 77, 79, 8.5, 3],
      ['Maxi Kleber', 'PF', 32, 74, 74, 6.0, 2],
      ['Daniel Gafford', 'C', 26, 80, 82, 11.5, 2],
    ]
  },
  {
    id: 'MIN', abbr: 'MIN', city: 'Minnesota', name: 'Pack', conf: 'West', color: '#1e40af', exp: 'Contender',
    roster: [
      ['Mike Conley', 'PG', 37, 79, 79, 10.0, 2],
      ['Anthony Edwards', 'SG', 23, 93, 97, 33.0, 4],
      ['Jaden McDaniels', 'SF', 24, 80, 85, 19.0, 4],
      ['Julius Randle', 'PF', 29, 85, 85, 25.0, 2],
      ['Rudy Gobert', 'C', 32, 85, 85, 30.0, 3],
      ['Rob Dillingham', 'PG', 19, 75, 86, 6.0, 4],
      ['Donte DiVincenzo', 'SG', 27, 80, 81, 10.0, 3],
      ['Nickeil Alexander-Walker', 'SF', 26, 77, 79, 4.0, 1],
      ['Joe Ingles', 'PF', 37, 71, 71, 1.5, 1],
      ['Naz Reid', 'C', 25, 82, 85, 0.0 + 0.0 || 0.0, 2], // adjusted below
    ]
  },
  {
    id: 'PHX', abbr: 'PHX', city: 'Phoenix', name: 'Solar', conf: 'West', color: '#ea580c', exp: 'Contender',
    roster: [
      ['Tyus Jones', 'PG', 28, 79, 80, 3.5, 1],
      ['Devin Booker', 'SG', 27, 92, 93, 36.0, 4],
      ['Bradley Beal', 'SF', 31, 82, 82, 31.0, 3],
      ['Kevin Durant', 'PF', 36, 92, 92, 38.0, 2],
      ['Jusuf Nurkic', 'C', 30, 78, 78, 13.0, 2],
      ['Monte Morris', 'PG', 29, 74, 74, 2.5, 1],
      ['Grayson Allen', 'SG', 29, 78, 78, 9.0, 4],
      ['Royce ONeale', 'SF', 31, 75, 75, 3.5, 4],
      ['Ryan Dunn', 'PF', 21, 74, 82, 2.0, 4],
      ['Mason Plumlee', 'C', 34, 73, 73, 1.5, 1],
    ]
  },
  {
    id: 'LAL', abbr: 'LAL', city: 'Los Angeles', name: 'Royals', conf: 'West', color: '#9333ea', exp: 'Playoffs',
    roster: [
      ['D’Angelo Russell', 'PG', 28, 80, 80, 16.0, 1],
      ['Austin Reaves', 'SG', 26, 82, 84, 13.0, 3],
      ['Rui Hachimura', 'SF', 26, 79, 81, 15.0, 2],
      ['LeBron James', 'PF', 39, 90, 90, 36.0, 2],
      ['Anthony Davis', 'C', 31, 93, 93, 37.0, 4],
      ['Gabe Vincent', 'PG', 28, 74, 75, 7.0, 2],
      ['Max Christie', 'SG', 21, 74, 81, 4.5, 4],
      ['Dalton Knecht', 'SF', 23, 77, 84, 3.5, 4],
      ['Jarred Vanderbilt', 'PF', 25, 76, 79, 4.0, 4],
      ['Jaxson Hayes', 'C', 24, 73, 76, 2.0, 1],
    ]
  },
  {
    id: 'GSW', abbr: 'GSW', city: 'Golden State', name: 'Bay', conf: 'West', color: '#eab308', exp: 'Playoffs',
    roster: [
      ['Stephen Curry', 'PG', 36, 93, 93, 40.0, 3],
      ['Brandin Podziemski', 'SG', 21, 78, 85, 4.0, 3],
      ['Andrew Wiggins', 'SF', 29, 80, 80, 22.0, 3],
      ['Jonathan Kuminga', 'PF', 22, 82, 89, 8.0, 1],
      ['Draymond Green', 'C', 34, 81, 81, 21.0, 3],
      ['DeAnthony Melton', 'PG', 26, 78, 80, 11.0, 1],
      ['Buddy Hield', 'SG', 31, 78, 78, 8.5, 4],
      ['Gary Payton II', 'SF', 31, 75, 75, 8.0, 1],
      ['Kyle Anderson', 'PF', 31, 76, 76, 8.0, 3],
      ['Trayce Jackson-Davis', 'C', 24, 77, 82, 2.5, 3],
    ]
  },
  {
    id: 'MEM', abbr: 'MEM', city: 'Memphis', name: 'Kodiaks', conf: 'West', color: '#0284c7', exp: 'Playoffs',
    roster: [
      ['Ja Morant', 'PG', 25, 91, 94, 32.0, 4],
      ['Desmond Bane', 'SG', 26, 85, 87, 28.0, 4],
      ['Marcus Smart', 'SF', 30, 80, 80, 17.0, 2],
      ['Jaren Jackson Jr.', 'PF', 25, 87, 90, 24.0, 2],
      ['Zach Edey', 'C', 22, 78, 86, 5.5, 4],
      ['Scotty Pippen Jr.', 'PG', 23, 75, 80, 2.5, 4],
      ['Luke Kennard', 'SG', 28, 76, 76, 8.5, 1],
      ['Vince Williams Jr.', 'SF', 24, 76, 81, 2.5, 3],
      ['Santi Aldama', 'PF', 23, 77, 82, 4.0, 1],
      ['Brandon Clarke', 'C', 28, 78, 79, 11.0, 3],
    ]
  },
  {
    id: 'SAC', abbr: 'SAC', city: 'Sacramento', name: 'Crowns', conf: 'West', color: '#7c3aed', exp: 'Playoffs',
    roster: [
      ['DeAaron Fox', 'PG', 26, 90, 91, 31.0, 2],
      ['Kevin Huerter', 'SG', 26, 77, 79, 14.0, 2],
      ['DeMar DeRozan', 'SF', 35, 84, 84, 21.0, 3],
      ['Keegan Murray', 'PF', 24, 81, 86, 9.0, 2],
      ['Domantas Sabonis', 'C', 28, 89, 90, 33.0, 4],
      ['Jordan McLaughlin', 'PG', 28, 73, 73, 2.5, 1],
      ['Malik Monk', 'SG', 26, 81, 82, 16.0, 4],
      ['Keon Ellis', 'SF', 24, 76, 81, 2.5, 2],
      ['Trey Lyles', 'PF', 28, 75, 75, 6.5, 1],
      ['Alex Len', 'C', 31, 72, 72, 2.5, 1],
    ]
  },
  {
    id: 'HOU', abbr: 'HOU', city: 'Houston', name: 'Orbit', conf: 'West', color: '#dc2626', exp: 'Playoffs',
    roster: [
      ['Fred VanVleet', 'PG', 30, 82, 82, 30.0, 2],
      ['Jalen Green', 'SG', 22, 84, 89, 18.0, 3],
      ['Dillon Brooks', 'SF', 28, 78, 78, 18.0, 3],
      ['Jabari Smith Jr.', 'PF', 21, 80, 87, 10.0, 2],
      ['Alperen Sengun', 'C', 22, 88, 93, 18.0, 4],
      ['Reed Sheppard', 'PG', 20, 77, 88, 10.0, 4],
      ['Cam Whitmore', 'SG', 20, 77, 86, 3.5, 3],
      ['Amen Thompson', 'SF', 21, 81, 91, 9.5, 3],
      ['Tari Eason', 'PF', 23, 78, 84, 4.0, 2],
      ['Steven Adams', 'C', 31, 77, 77, 11.0, 1],
    ]
  },
  {
    id: 'NOP', abbr: 'NOP', city: 'New Orleans', name: 'Bayou', conf: 'West', color: '#0f766e', exp: 'Playoffs',
    roster: [
      ['Dejounte Murray', 'PG', 28, 84, 85, 24.0, 4],
      ['CJ McCollum', 'SG', 33, 82, 82, 26.0, 2],
      ['Brandon Ingram', 'SF', 27, 85, 86, 28.0, 1],
      ['Zion Williamson', 'PF', 24, 89, 93, 30.0, 4],
      ['Yves Missi', 'C', 20, 75, 84, 3.5, 4],
      ['Jose Alvarado', 'PG', 26, 76, 78, 4.0, 3],
      ['Jordan Hawkins', 'SG', 22, 76, 82, 4.5, 3],
      ['Trey Murphy III', 'SF', 24, 82, 87, 9.0, 4],
      ['Herb Jones', 'PF', 26, 81, 83, 7.0, 3],
      ['Daniel Theis', 'C', 32, 73, 73, 2.0, 1],
    ]
  },
  {
    id: 'LAC', abbr: 'LAC', city: 'Los Angeles', name: 'Harbor', conf: 'West', color: '#e11d48', exp: 'Playoffs',
    roster: [
      ['James Harden', 'PG', 35, 85, 85, 28.0, 2],
      ['Norman Powell', 'SG', 31, 82, 82, 16.0, 2],
      ['Terance Mann', 'SF', 28, 77, 78, 11.0, 3],
      ['Kawhi Leonard', 'PF', 33, 89, 89, 36.0, 3],
      ['Ivica Zubac', 'C', 27, 83, 84, 14.0, 4],
      ['Kris Dunn', 'PG', 30, 76, 76, 5.0, 3],
      ['Kevin Porter Jr.', 'SG', 24, 75, 79, 2.5, 2],
      ['Derrick Jones Jr.', 'SF', 27, 77, 78, 9.5, 3],
      ['Nicolas Batum', 'PF', 35, 74, 74, 4.5, 2],
      ['Mo Bamba', 'C', 26, 73, 75, 2.5, 1],
    ]
  },
  {
    id: 'SAS', abbr: 'SAS', city: 'San Antonio', name: 'Alamo', conf: 'West', color: '#a1a1aa', exp: 'Rebuild',
    roster: [
      ['Chris Paul', 'PG', 39, 79, 79, 10.5, 1],
      ['Devin Vassell', 'SG', 24, 83, 87, 24.0, 4],
      ['Harrison Barnes', 'SF', 32, 78, 78, 17.0, 2],
      ['Jeremy Sochan', 'PF', 21, 79, 86, 6.0, 2],
      ['Victor Wembanyama', 'C', 20, 93, 99, 13.0, 3],
      ['Stephon Castle', 'PG', 19, 78, 88, 9.5, 4],
      ['Tre Jones', 'SG', 24, 76, 79, 9.0, 1],
      ['Keldon Johnson', 'SF', 25, 78, 81, 17.0, 3],
      ['Julian Champagnie', 'PF', 23, 74, 79, 3.0, 3],
      ['Zach Collins', 'C', 26, 75, 77, 14.0, 2],
    ]
  },
  {
    id: 'UTA', abbr: 'UTA', city: 'Utah', name: 'Canyon', conf: 'West', color: '#6366f1', exp: 'Rebuild',
    roster: [
      ['Keyonte George', 'PG', 20, 79, 87, 4.5, 3],
      ['Collin Sexton', 'SG', 25, 81, 83, 18.0, 2],
      ['Taylor Hendricks', 'SF', 20, 76, 85, 6.0, 3],
      ['Lauri Markkanen', 'PF', 27, 87, 89, 31.0, 4],
      ['Walker Kessler', 'C', 23, 80, 86, 4.0, 2],
      ['Isaiah Collier', 'PG', 20, 74, 83, 2.5, 4],
      ['Jordan Clarkson', 'SG', 32, 78, 78, 14.0, 2],
      ['Cody Williams', 'SF', 19, 74, 84, 5.5, 4],
      ['John Collins', 'PF', 27, 80, 81, 24.0, 2],
      ['Drew Eubanks', 'C', 27, 73, 74, 5.0, 2],
    ]
  },
  {
    id: 'POR', abbr: 'POR', city: 'Portland', name: 'Pines', conf: 'West', color: '#ef4444', exp: 'Rebuild',
    roster: [
      ['Scoot Henderson', 'PG', 20, 79, 89, 10.5, 3],
      ['Anfernee Simons', 'SG', 25, 82, 85, 24.0, 2],
      ['Deni Avdija', 'SF', 23, 81, 86, 15.0, 4],
      ['Jerami Grant', 'PF', 30, 81, 81, 26.0, 4],
      ['Deandre Ayton', 'C', 26, 82, 83, 28.0, 2],
      ['Dalano Banton', 'PG', 24, 74, 78, 2.5, 1],
      ['Shaedon Sharpe', 'SG', 21, 81, 89, 7.0, 2],
      ['Toumani Camara', 'SF', 24, 76, 82, 2.0, 3],
      ['Jabari Walker', 'PF', 22, 74, 79, 2.0, 1],
      ['Donovan Clingan', 'C', 20, 77, 86, 7.0, 4],
    ]
  },
];

// Fix Naz Reid's salary cleanly in MIN without exceeding $140M cap
MASTER_ROSTERS.find(t => t.id === 'MIN').roster[9][5] = 1.5;

const POSITIONS = ['PG', 'SG', 'SF', 'PF', 'C'];

// Core utility helpers
const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const clamp = (val, min, max) => Math.max(min, Math.min(max, val));
const randNormal = () => {
  let u = 0, v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
};

function generatePlayer(teamId, pos, ovr, pot, age, nameOverride = null, salaryOverride = null, yearsOverride = null) {
  const name = nameOverride || `${FIRST_NAMES[randInt(0, FIRST_NAMES.length - 1)]} ${LAST_NAMES[randInt(0, LAST_NAMES.length - 1)]}`;
  const ratings = createRatingsFromOvr(ovr, pos);
  const salary = salaryOverride !== null
    ? salaryOverride
    : Number(clamp(Math.pow(Math.max(0, ovr - 65) / 10, 2.1) * 4.2 + 1.8, 1.5, 42.0).toFixed(1));
  return {
    id: uid(),
    teamId,
    name,
    pos,
    age,
    ovr,
    pot: Math.max(ovr, pot),
    ratings,
    salary,
    years: yearsOverride !== null ? yearsOverride : randInt(1, 4),
    minutes: 0,
    usage: 'Normal',
    stats: { gp: 0, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0 },
    lastSeasonStats: null,
    careerStats: { gp: 0, pts: 0, reb: 0, ast: 0, rings: 0, mvps: 0, allNba: 0 }
  };
}

// Performance-adjusted dynamic contract demand for Free Agency
function calcDesiredSalary(player) {
  const base = Math.pow(Math.max(0, player.ovr - 65) / 10, 2.05) * 4.3 + 1.5;

  // Age & Potential multiplier (young high-upside players command a premium; aging vets ask less)
  const potPremium = Math.max(0, player.pot - player.ovr) * 0.25;
  const ageMult = player.age <= 25 ? 1.08 : player.age <= 29 ? 1.04 : player.age <= 32 ? 0.94 : 0.80;

  // Previous season performance modifier (PPG, RPG, APG vs expected output for OVR)
  let perfMult = 1.0;
  const ls = player.lastSeasonStats;
  if (ls && ls.gp >= 15) {
    const ppg = ls.pts / ls.gp;
    const rpg = ls.reb / ls.gp;
    const apg = ls.ast / ls.gp;
    const prodScore = ppg + rpg * 0.65 + apg * 0.9;
    const expectedScore = Math.max(8, (player.ovr - 65) * 1.45);
    const ratio = prodScore / expectedScore;
    perfMult = clamp(0.82 + (ratio - 0.82) * 0.55, 0.78, 1.28);
  }

  return Number(clamp((base + potPremium) * ageMult * perfMult, 1.5, 44.0).toFixed(1));
}

function getLetterGrade(rating) {
  if (rating >= 92) return { grade: 'A+', color: 'text-emerald-400 bg-emerald-500/15 border-emerald-500/30' };
  if (rating >= 86) return { grade: 'A', color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' };
  if (rating >= 81) return { grade: 'B+', color: 'text-sky-400 bg-sky-500/15 border-sky-500/30' };
  if (rating >= 76) return { grade: 'B', color: 'text-sky-400 bg-sky-500/10 border-sky-500/20' };
  if (rating >= 71) return { grade: 'C+', color: 'text-amber-400 bg-amber-500/15 border-amber-500/30' };
  if (rating >= 66) return { grade: 'C', color: 'text-amber-400 bg-amber-500/10 border-amber-500/20' };
  return { grade: 'D', color: 'text-rose-400 bg-rose-500/10 border-rose-500/20' };
}

function getOvrBadgeColor(ovr) {
  if (ovr >= 90) return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
  if (ovr >= 82) return 'bg-sky-500/20 text-sky-300 border-sky-500/40';
  if (ovr >= 75) return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
  return 'bg-zinc-800 text-zinc-400 border-zinc-700';
}

function createRatingsFromOvr(ovr, pos) {
  const jitter = () => randInt(-6, 6);
  const isGuard = pos === 'PG' || pos === 'SG';
  const isBig = pos === 'PF' || pos === 'C';
  return {
    inside: clamp(ovr + (isBig ? 6 : -3) + jitter(), 45, 99),
    mid: clamp(ovr + (isGuard ? 3 : -2) + jitter(), 45, 99),
    three: clamp(ovr + (isGuard ? 5 : pos === 'C' ? -10 : 1) + jitter(), 40, 99),
    playmaking: clamp(ovr + (pos === 'PG' ? 8 : isBig ? -10 : -2) + jitter(), 40, 99),
    defense: clamp(ovr + jitter(), 45, 99),
    rebounding: clamp(ovr + (isBig ? 9 : -12) + jitter(), 40, 99),
  };
}

function calcOffDef(p) {
  const off = Math.round((p.ratings.inside * 0.28 + p.ratings.mid * 0.2 + p.ratings.three * 0.28 + p.ratings.playmaking * 0.24));
  const def = Math.round((p.ratings.defense * 0.65 + p.ratings.rebounding * 0.35));
  return { off, def };
}

function calcOvrFromRatings(r) {
  return clamp(Math.round((r.inside + r.mid + r.three + r.playmaking + r.defense + r.rebounding) / 6), 55, 99);
}

function autoBalanceMinutes(teamPlayers) {
  const sorted = [...teamPlayers].sort((a, b) => b.ovr - a.ovr);
  const targetMins = [36, 34, 32, 30, 28, 22, 18, 16, 14, 10, 0, 0, 0, 0, 0];
  return sorted.map((p, idx) => ({
    ...p,
    minutes: targetMins[idx] !== undefined ? targetMins[idx] : 0,
    usage: idx === 0 ? 'High' : idx <= 4 ? 'Normal' : 'Low'
  }));
}

// ============================================================================
// SCHEDULE GENERATOR (82 GAMES PER TEAM, 82 MATCH DAYS)
// ============================================================================
function generateSchedule(teams) {
  const teamIds = teams.map(t => t.id);
  const n = teamIds.length; // 30
  const half = n / 2;
  const schedule = [];
  let rotating = teamIds.slice(1);
  const fixed = teamIds[0];

  // Generate 82 days using circle method
  for (let day = 1; day <= 82; day++) {
    const roundTeams = [fixed, ...rotating];
    const flipHome = day % 2 === 0;
    for (let i = 0; i < half; i++) {
      const t1 = roundTeams[i];
      const t2 = roundTeams[n - 1 - i];
      const homeId = (i % 2 === 0) !== flipHome ? t1 : t2;
      const awayId = homeId === t1 ? t2 : t1;
      schedule.push({
        id: `d${day}_${homeId}_${awayId}`,
        day,
        homeId,
        awayId,
        played: false,
        homeScore: 0,
        awayScore: 0,
        boxScore: null
      });
    }
    // Rotate array
    rotating = [rotating[rotating.length - 1], ...rotating.slice(0, rotating.length - 1)];
  }
  return schedule;
}

// ============================================================================
// LEAGUE INITIALIZER
// ============================================================================
function createInitialLeague() {
  const teams = [];
  let players = [];
  const draftPicks = [];

  MASTER_ROSTERS.forEach(tpl => {
    teams.push({
      id: tpl.id,
      abbr: tpl.abbr || tpl.id,
      city: tpl.city,
      name: tpl.name,
      conf: tpl.conf,
      color: tpl.color,
      expectation: tpl.exp,
      wins: 0,
      losses: 0,
      streak: 0
    });

    // Create draft picks for next 2 seasons
    [2026, 2027].forEach(yr => {
      draftPicks.push({ id: `${yr}_R1_${tpl.id}`, year: yr, round: 1, originalTeamId: tpl.id, ownerTeamId: tpl.id });
      draftPicks.push({ id: `${yr}_R2_${tpl.id}`, year: yr, round: 2, originalTeamId: tpl.id, ownerTeamId: tpl.id });
    });

    // Load all 10 explicit players directly from MASTER_ROSTERS (no random bench fillers)
    const teamRoster = tpl.roster.map(([name, pos, age, ovr, pot, sal, yrs]) =>
      generatePlayer(tpl.id, pos, ovr, pot, age, name, sal, yrs)
    );

    const balanced = autoBalanceMinutes(teamRoster);
    players = players.concat(balanced);
  });

  const schedule = generateSchedule(teams);

  return {
    season: 2026,
    day: 1,
    phase: 'SETUP', // SETUP | FANTASY_DRAFT | REGULAR_SEASON | PLAYOFFS | OFFSEASON_AWARDS | OFFSEASON_GM_REVIEW | OFFSEASON_PROGRESSION | OFFSEASON_DRAFT | OFFSEASON_FREE_AGENCY
    userTeamId: null,
    teams,
    players,
    draftPicks,
    schedule,
    playoffs: null,
    fantasyDraft: null,
    offseason: {
      awards: null,
      gmReview: null,
      progressionLog: [],
      retirements: [],
      draftOrder: [],
      draftClass: [],
      currentPickIdx: 0,
      faDay: 1,
      faOffers: {}, // playerId -> { salary, years }
      faLog: []
    },
    gm: {
      wins: 0,
      losses: 0,
      playoffAppearances: 0,
      titles: 0,
      jobSecurity: 75,
      seasonsCoached: 0,
      fired: false,
      jobOffers: []
    },
    history: {
      champions: [], // { season, teamId, teamName, mvpName, fmvpName, record }
      hallOfFame: [] // { name, pos, retiredSeason, pts, reb, ast, rings, mvps }
    }
  };
}

// ============================================================================
// SCORE-FIRST SIMULATION ENGINE
// ============================================================================
function getTeamStrength(roster) {
  const active = roster.filter(p => p.minutes > 0);
  if (active.length === 0) return { off: 70, def: 70, ovr: 70 };
  const totalMin = active.reduce((s, p) => s + p.minutes, 0) || 240;
  let off = 0, def = 0, ovr = 0;
  active.forEach(p => {
    const w = p.minutes / totalMin;
    const { off: pOff, def: pDef } = calcOffDef(p);
    off += pOff * w;
    def += pDef * w;
    ovr += p.ovr * w;
  });
  return { off, def, ovr: Math.round(ovr) };
}

function distributeBoxScore(teamScore, roster) {
  const active = roster.filter(p => p.minutes > 0);
  const usageMult = { Low: 0.72, Normal: 1.0, High: 1.32 };

  const ptWeights = active.map(p => {
    const scoreSkill = (p.ratings.inside + p.ratings.mid + p.ratings.three) / 3;
    return Math.max(1, p.minutes * usageMult[p.usage] * Math.pow(scoreSkill / 70, 2.2));
  });
  const totalPtW = ptWeights.reduce((a, b) => a + b, 0) || 1;

  const teamReb = randInt(38, 52);
  const rebWeights = active.map(p => Math.max(1, p.minutes * Math.pow(p.ratings.rebounding / 65, 2.4)));
  const totalRebW = rebWeights.reduce((a, b) => a + b, 0) || 1;

  const teamAst = Math.round(teamScore * (0.20 + Math.random() * 0.06));
  const astWeights = active.map(p => Math.max(1, p.minutes * usageMult[p.usage] * Math.pow(p.ratings.playmaking / 65, 2.5)));
  const totalAstW = astWeights.reduce((a, b) => a + b, 0) || 1;

  let assignedPts = 0;
  const lines = active.map((p, i) => {
    const pts = Math.round((ptWeights[i] / totalPtW) * teamScore);
    assignedPts += pts;
    const reb = Math.round((rebWeights[i] / totalRebW) * teamReb);
    const ast = Math.round((astWeights[i] / totalAstW) * teamAst);
    const stl = Math.random() < (p.minutes / 36) * (p.ratings.defense / 95) ? randInt(1, 3) : 0;
    const blk = Math.random() < (p.minutes / 36) * ((p.pos === 'C' || p.pos === 'PF' ? 1.4 : 0.4) * p.ratings.defense / 100) ? randInt(1, 3) : 0;
    return {
      playerId: p.id,
      name: p.name,
      pos: p.pos,
      min: p.minutes,
      pts,
      reb,
      ast,
      stl,
      blk
    };
  });

  // Adjust rounding difference on top scorer so team total matches exactly
  const diff = teamScore - assignedPts;
  if (lines.length > 0 && diff !== 0) {
    lines[0].pts = Math.max(0, lines[0].pts + diff);
  }
  return lines;
}

function simulateMatchup(homeRoster, awayRoster) {
  const hStr = getTeamStrength(homeRoster);
  const aStr = getTeamStrength(awayRoster);

  const homeExp = 110 + (hStr.off - aStr.def) * 0.48 + 2.5; // Home court advantage
  const awayExp = 110 + (aStr.off - hStr.def) * 0.48;

  let homeScore = Math.round(clamp(homeExp + randNormal() * 10.5, 78, 152));
  let awayScore = Math.round(clamp(awayExp + randNormal() * 10.5, 78, 152));

  // Overtime if tied
  while (homeScore === awayScore) {
    homeScore += randInt(6, 15);
    awayScore += randInt(6, 15);
  }

  const homeBox = distributeBoxScore(homeScore, homeRoster);
  const awayBox = distributeBoxScore(awayScore, awayRoster);

  return { homeScore, awayScore, homeBox, awayBox };
}

function calcTradeValue(player) {
  const ageFactor = player.age <= 23 ? 1.25 : player.age <= 27 ? 1.1 : player.age <= 31 ? 0.95 : 0.72;
  const potBonus = Math.max(0, player.pot - player.ovr) * 1.4;
  const raw = (Math.pow(Math.max(1, player.ovr - 62), 1.65) + potBonus) * ageFactor;
  const contractPenalty = player.salary > 30 && player.ovr < 84 ? 0.75 : 1.0;
  return Math.round(raw * contractPenalty);
}

function calcPickValue(pick) {
  return pick.round === 1 ? 68 : 22;
}

function pickBestFantasyPlayer(pool, teamRoster, capUsed) {
  if (!pool || pool.length === 0) return null;
  const affordable = pool.filter(p => capUsed + p.salary <= SALARY_CAP);
  const candidates = affordable.length > 0
    ? affordable
    : [...pool].sort((a, b) => a.salary - b.salary).slice(0, 10);

  const posCounts = { PG: 0, SG: 0, SF: 0, PF: 0, C: 0 };
  teamRoster.forEach(p => {
    if (posCounts[p.pos] !== undefined) posCounts[p.pos] += 1;
  });

  let best = candidates[0];
  let bestScore = -Infinity;

  candidates.forEach(p => {
    const count = posCounts[p.pos] || 0;
    const posBonus = count === 0 ? 6.5 : count === 1 ? 1.5 : count === 2 ? -6.0 : -12.0;
    const ageMod = p.age <= 24 ? 2.5 : p.age >= 33 ? -3.0 : 0;
    const potBonus = Math.max(0, p.pot - p.ovr) * 0.45;
    const score = p.ovr * 1.45 + potBonus + ageMod + posBonus;
    if (score > bestScore) {
      bestScore = score;
      best = p;
    }
  });

  return best;
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  const [league, setLeague] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to load save', e);
    }
    return createInitialLeague();
  });

  const [activeTab, setActiveTab] = useState('hub'); // hub | roster | standings | trade | offseason | history
  const [selectedBoxScore, setSelectedBoxScore] = useState(null);
  const [toast, setToast] = useState(null);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [deadlineAlertTarget, setDeadlineAlertTarget] = useState(null);
  const [champModalData, setChampModalData] = useState(null);

  // Setup & Fantasy Draft local state
  const [startMode, setStartMode] = useState('standard'); // standard | fantasy
  const [draftSlotMode, setDraftSlotMode] = useState('random'); // random | custom
  const [customDraftSlot, setCustomDraftSlot] = useState(1);
  const [fdSearch, setFdSearch] = useState('');
  const [fdPosFilter, setFdPosFilter] = useState('ALL');
  const [fdSortBy, setFdSortBy] = useState('ovr'); // ovr | pot | age | salary
  const [fdMobileTab, setFdMobileTab] = useState('pool'); // pool | roster | picks

  // Trade Machine local state
  const [tradePartnerId, setTradePartnerId] = useState('');
  const [userTradePlayers, setUserTradePlayers] = useState([]);
  const [userTradePicks, setUserTradePicks] = useState([]);
  const [cpuTradePlayers, setCpuTradePlayers] = useState([]);
  const [cpuTradePicks, setCpuTradePicks] = useState([]);

  // Standings / Leaders subtab
  const [standingsView, setStandingsView] = useState('standings'); // standings | playoffs | leaders
  const [leaderStat, setLeaderStat] = useState('pts'); // pts | reb | ast | mvp
  const [showCompletedRounds, setShowCompletedRounds] = useState(false);

  // Free Agency offer modal
  const [faOfferTarget, setFaOfferTarget] = useState(null);
  const [faOfferSalary, setFaOfferSalary] = useState(10);
  const [faOfferYears, setFaOfferYears] = useState(2);

  const fileInputRef = useRef(null);

  // Auto-save to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(league));
    } catch (e) {
      // Ignore quota errors gracefully
    }
  }, [league]);

  const showToast = (msg, type = 'info') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3200);
  };

  // Derived helpers
  const userTeam = useMemo(() => league.teams.find(t => t.id === league.userTeamId), [league.teams, league.userTeamId]);
  const userRoster = useMemo(() => league.players.filter(p => p.teamId === league.userTeamId), [league.players, league.userTeamId]);
  const userCapUsed = useMemo(() => Number(userRoster.reduce((s, p) => s + p.salary, 0).toFixed(1)), [userRoster]);
  const userCapSpace = Number((SALARY_CAP - userCapUsed).toFixed(1));

  // Sorted conference standings
  const standings = useMemo(() => {
    const sortFn = (a, b) => (b.wins - a.wins) || (a.losses - b.losses);
    return {
      East: league.teams.filter(t => t.conf === 'East').sort(sortFn),
      West: league.teams.filter(t => t.conf === 'West').sort(sortFn)
    };
  }, [league.teams]);

  // ==========================================================================
  // CORE GAME ACTIONS
  // ==========================================================================
  const handleSelectTeam = (teamId) => {
    const t = league.teams.find(x => x.id === teamId);
    if (startMode === 'fantasy') {
      setLeague(prev => {
        // Strip teamId from every player across all 30 teams into one Fantasy Draft pool
        const strippedPlayers = prev.players.map(p => ({
          ...p,
          teamId: null,
          minutes: 0,
          usage: 'Normal'
        }));

        // Build 30-team draft order (random or custom user slot)
        const otherIds = prev.teams.filter(tm => tm.id !== teamId).map(tm => tm.id);
        for (let i = otherIds.length - 1; i > 0; i--) {
          const j = randInt(0, i);
          [otherIds[i], otherIds[j]] = [otherIds[j], otherIds[i]];
        }
        const userIdx = draftSlotMode === 'custom'
          ? clamp(customDraftSlot - 1, 0, 29)
          : randInt(0, 29);
        const baseOrder = [...otherIds.slice(0, userIdx), teamId, ...otherIds.slice(userIdx)];

        // Generate 10-round snake draft order (300 picks total)
        const totalRounds = 10;
        const order = [];
        let pickNum = 1;
        for (let r = 1; r <= totalRounds; r++) {
          const roundOrder = r % 2 === 1 ? baseOrder : [...baseOrder].reverse();
          roundOrder.forEach(tId => {
            order.push({ pickNum, round: r, teamId: tId });
            pickNum++;
          });
        }

        return {
          ...prev,
          userTeamId: teamId,
          phase: 'FANTASY_DRAFT',
          players: strippedPlayers,
          fantasyDraft: {
            rounds: totalRounds,
            order,
            currentPickIdx: 0,
            picks: []
          }
        };
      });
      setFdSearch('');
      setFdPosFilter('ALL');
      setFdSortBy('ovr');
      setFdMobileTab('pool');
      showToast(`Fantasy Draft initialized for ${t.city}!`, 'success');
      return;
    }

    setLeague(prev => ({
      ...prev,
      userTeamId: teamId,
      phase: 'REGULAR_SEASON'
    }));
    setActiveTab('hub');
    showToast(`Welcome to ${t.city}! Your GM career begins.`, 'success');
  };

  function finalizeFantasyDraft(prev, draftedPlayers) {
    let players = [...draftedPlayers];
    const nextTeams = prev.teams.map(t => {
      const roster = players.filter(p => p.teamId === t.id);
      const balanced = autoBalanceMinutes(roster);
      const balMap = new Map(balanced.map(p => [p.id, p]));
      players = players.map(p => (balMap.has(p.id) ? balMap.get(p.id) : p));
      const str = getTeamStrength(balanced);
      const exp = str.ovr >= 83 ? 'Contender' : str.ovr >= 78 ? 'Playoffs' : 'Rebuild';
      return { ...t, expectation: exp };
    });

    setActiveTab('hub');
    showToast('Fantasy Draft complete! All 30 rotations balanced — Season 1 begins.', 'success');

    return {
      ...prev,
      phase: 'REGULAR_SEASON',
      teams: nextTeams,
      players,
      fantasyDraft: null
    };
  }

  const makeFantasyPick = (playerId) => {
    const fd = league.fantasyDraft;
    if (league.phase !== 'FANTASY_DRAFT' || !fd) return;
    const currentSlot = fd.order[fd.currentPickIdx];
    if (!currentSlot || currentSlot.teamId !== league.userTeamId) return;

    const target = league.players.find(p => p.id === playerId && p.teamId === null);
    if (!target) return;

    if (userCapUsed + target.salary > SALARY_CAP) {
      showToast(`Cannot draft ${target.name} — exceeds the $140M Hard Salary Cap!`, 'error');
      return;
    }

    setLeague(prev => {
      const prevFd = prev.fantasyDraft;
      if (!prevFd) return prev;
      const slot = prevFd.order[prevFd.currentPickIdx];
      const updatedPlayers = prev.players.map(p =>
        p.id === playerId ? { ...p, teamId: slot.teamId } : p
      );
      const newPickRecord = {
        pickNum: slot.pickNum,
        round: slot.round,
        teamId: slot.teamId,
        playerId: target.id,
        playerName: target.name,
        pos: target.pos,
        ovr: target.ovr,
        salary: target.salary
      };
      const nextIdx = prevFd.currentPickIdx + 1;
      if (nextIdx >= prevFd.order.length) {
        return finalizeFantasyDraft(prev, updatedPlayers);
      }
      return {
        ...prev,
        players: updatedPlayers,
        fantasyDraft: {
          ...prevFd,
          currentPickIdx: nextIdx,
          picks: [newPickRecord, ...prevFd.picks]
        }
      };
    });
  };

  const simFantasyDraft = (mode = 'toUser') => {
    setLeague(prev => {
      if (prev.phase !== 'FANTASY_DRAFT' || !prev.fantasyDraft) return prev;
      const fd = prev.fantasyDraft;
      let currentPickIdx = fd.currentPickIdx;
      const newPicks = [...fd.picks];

      const players = prev.players.map(p => ({ ...p }));
      const pool = players.filter(p => p.teamId === null);
      const rostersByTeam = new Map();
      const capByTeam = new Map();
      prev.teams.forEach(t => {
        rostersByTeam.set(t.id, []);
        capByTeam.set(t.id, 0);
      });
      players.forEach(p => {
        if (p.teamId && rostersByTeam.has(p.teamId)) {
          rostersByTeam.get(p.teamId).push(p);
          capByTeam.set(p.teamId, capByTeam.get(p.teamId) + p.salary);
        }
      });

      while (currentPickIdx < fd.order.length && pool.length > 0) {
        const slot = fd.order[currentPickIdx];
        if (mode === 'toUser' && slot.teamId === prev.userTeamId) break;

        const chosen = pickBestFantasyPlayer(
          pool,
          rostersByTeam.get(slot.teamId),
          capByTeam.get(slot.teamId)
        );
        if (!chosen) break;

        chosen.teamId = slot.teamId;
        rostersByTeam.get(slot.teamId).push(chosen);
        capByTeam.set(slot.teamId, Number((capByTeam.get(slot.teamId) + chosen.salary).toFixed(1)));
        const poolIdx = pool.findIndex(p => p.id === chosen.id);
        if (poolIdx !== -1) pool.splice(poolIdx, 1);

        newPicks.unshift({
          pickNum: slot.pickNum,
          round: slot.round,
          teamId: slot.teamId,
          playerId: chosen.id,
          playerName: chosen.name,
          pos: chosen.pos,
          ovr: chosen.ovr,
          salary: chosen.salary
        });

        currentPickIdx++;
        if (mode === 'next') break;
      }

      if (currentPickIdx >= fd.order.length) {
        return finalizeFantasyDraft(prev, players);
      }

      return {
        ...prev,
        players,
        fantasyDraft: {
          ...fd,
          currentPickIdx,
          picks: newPicks
        }
      };
    });
  };

  // Simulate N days of Regular Season
  const simulateDays = (targetDay, bypassDeadlineAlert = false) => {
    if (!bypassDeadlineAlert && league.phase === 'REGULAR_SEASON' && league.day <= 52 && targetDay >= 52) {
      setDeadlineAlertTarget(targetDay);
      return;
    }

    setLeague(prev => {
      if (prev.phase !== 'REGULAR_SEASON') return prev;
      const endDay = Math.min(82, targetDay);
      if (prev.day > 82) return prev;

      const teamsMap = new Map(prev.teams.map(t => [t.id, { ...t }]));
      const playersMap = new Map(prev.players.map(p => [p.id, { ...p, stats: { ...p.stats }, careerStats: { ...p.careerStats } }]));
      const rostersByTeam = new Map();
      prev.teams.forEach(t => rostersByTeam.set(t.id, []));
      playersMap.forEach(p => {
        if (p.teamId && rostersByTeam.has(p.teamId)) rostersByTeam.get(p.teamId).push(p);
      });

      const newSchedule = prev.schedule.map(g => {
        if (g.played || g.day < prev.day || g.day > endDay) return g;
        const hRoster = rostersByTeam.get(g.homeId) || [];
        const aRoster = rostersByTeam.get(g.awayId) || [];
        const res = simulateMatchup(hRoster, aRoster);

        // Update team records
        const hTeam = teamsMap.get(g.homeId);
        const aTeam = teamsMap.get(g.awayId);
        if (res.homeScore > res.awayScore) {
          hTeam.wins += 1;
          hTeam.streak = hTeam.streak > 0 ? hTeam.streak + 1 : 1;
          aTeam.losses += 1;
          aTeam.streak = aTeam.streak < 0 ? aTeam.streak - 1 : -1;
        } else {
          aTeam.wins += 1;
          aTeam.streak = aTeam.streak > 0 ? aTeam.streak + 1 : 1;
          hTeam.losses += 1;
          hTeam.streak = hTeam.streak < 0 ? hTeam.streak - 1 : -1;
        }

        // Accumulate player stats
        [...res.homeBox, ...res.awayBox].forEach(line => {
          const p = playersMap.get(line.playerId);
          if (p) {
            p.stats.gp += 1;
            p.stats.pts += line.pts;
            p.stats.reb += line.reb;
            p.stats.ast += line.ast;
            p.stats.stl += line.stl;
            p.stats.blk += line.blk;
            p.careerStats.gp += 1;
            p.careerStats.pts += line.pts;
            p.careerStats.reb += line.reb;
            p.careerStats.ast += line.ast;
          }
        });

        const keepBox = g.homeId === prev.userTeamId || g.awayId === prev.userTeamId || g.day >= endDay - 1;
        return {
          ...g,
          played: true,
          homeScore: res.homeScore,
          awayScore: res.awayScore,
          boxScore: keepBox ? { home: res.homeBox, away: res.awayBox } : null
        };
      });

      const nextDay = endDay + 1;
      const updatedTeams = Array.from(teamsMap.values());
      const updatedPlayers = Array.from(playersMap.values());

      // Check if Regular Season finished -> Seed Playoffs
      if (nextDay > 82) {
        const sortFn = (a, b) => (b.wins - a.wins) || (a.losses - b.losses);
        const eastTop8 = updatedTeams.filter(t => t.conf === 'East').sort(sortFn).slice(0, 8);
        const westTop8 = updatedTeams.filter(t => t.conf === 'West').sort(sortFn).slice(0, 8);

        const makeSeries = (id, conf, round, high, low, seedH, seedL) => ({
          id, conf, round,
          highId: high.id, lowId: low.id,
          seedH, seedL,
          highWins: 0, lowWins: 0,
          winnerId: null,
          games: []
        });

        const r1 = [
          makeSeries('E_R1_1', 'East', 1, eastTop8[0], eastTop8[7], 1, 8),
          makeSeries('E_R1_2', 'East', 1, eastTop8[3], eastTop8[4], 4, 5),
          makeSeries('E_R1_3', 'East', 1, eastTop8[2], eastTop8[5], 3, 6),
          makeSeries('E_R1_4', 'East', 1, eastTop8[1], eastTop8[6], 2, 7),
          makeSeries('W_R1_1', 'West', 1, westTop8[0], westTop8[7], 1, 8),
          makeSeries('W_R1_2', 'West', 1, westTop8[3], westTop8[4], 4, 5),
          makeSeries('W_R1_3', 'West', 1, westTop8[2], westTop8[5], 3, 6),
          makeSeries('W_R1_4', 'West', 1, westTop8[1], westTop8[6], 2, 7),
        ];

        return {
          ...prev,
          day: 83,
          phase: 'PLAYOFFS',
          teams: updatedTeams,
          players: updatedPlayers,
          schedule: newSchedule,
          playoffs: { round: 1, series: r1, championId: null, fmvp: null }
        };
      }

      return {
        ...prev,
        day: nextDay,
        teams: updatedTeams,
        players: updatedPlayers,
        schedule: newSchedule
      };
    });
  };

  // ==========================================================================
  // PLAYOFFS SIMULATION
  // ==========================================================================
  const advancePlayoffs = (mode = 'game') => {
    setLeague(prev => {
      if (prev.phase !== 'PLAYOFFS' || !prev.playoffs) return prev;
      let playoffs = JSON.parse(JSON.stringify(prev.playoffs));
      const rostersByTeam = new Map();
      prev.teams.forEach(t => rostersByTeam.set(t.id, []));
      prev.players.forEach(p => {
        if (p.teamId && rostersByTeam.has(p.teamId)) rostersByTeam.get(p.teamId).push(p);
      });

      const simOneStep = () => {
        const activeSeries = playoffs.series.filter(s => s.round === playoffs.round && !s.winnerId);
        activeSeries.forEach(s => {
          const gNum = s.games.length + 1;
          const highIsHome = [1, 2, 5, 7].includes(gNum);
          const hId = highIsHome ? s.highId : s.lowId;
          const aId = highIsHome ? s.lowId : s.highId;
          const res = simulateMatchup(rostersByTeam.get(hId), rostersByTeam.get(aId));

          const homeWon = res.homeScore > res.awayScore;
          if ((highIsHome && homeWon) || (!highIsHome && !homeWon)) s.highWins += 1;
          else s.lowWins += 1;

          s.games.push({
            gameNum: gNum,
            homeId: hId,
            awayId: aId,
            homeScore: res.homeScore,
            awayScore: res.awayScore,
            boxScore: { home: res.homeBox, away: res.awayBox }
          });

          if (s.highWins === 4) s.winnerId = s.highId;
          if (s.lowWins === 4) s.winnerId = s.lowId;
        });

        // Check if current round is complete
        const stillActive = playoffs.series.some(s => s.round === playoffs.round && !s.winnerId);
        if (!stillActive) {
          const currentRoundSeries = playoffs.series.filter(s => s.round === playoffs.round);
          if (playoffs.round < 3) {
            const nextR = playoffs.round + 1;
            const eastW = currentRoundSeries.filter(s => s.conf === 'East');
            const westW = currentRoundSeries.filter(s => s.conf === 'West');
            for (let i = 0; i < eastW.length; i += 2) {
              const w1 = eastW[i].winnerId;
              const w2 = eastW[i + 1].winnerId;
              const s1 = w1 === eastW[i].highId ? eastW[i].seedH : eastW[i].seedL;
              const s2 = w2 === eastW[i + 1].highId ? eastW[i + 1].seedH : eastW[i + 1].seedL;
              playoffs.series.push({
                id: `E_R${nextR}_${i / 2 + 1}`, conf: 'East', round: nextR,
                highId: s1 < s2 ? w1 : w2, lowId: s1 < s2 ? w2 : w1,
                seedH: Math.min(s1, s2), seedL: Math.max(s1, s2),
                highWins: 0, lowWins: 0, winnerId: null, games: []
              });
            }
            for (let i = 0; i < westW.length; i += 2) {
              const w1 = westW[i].winnerId;
              const w2 = westW[i + 1].winnerId;
              const s1 = w1 === westW[i].highId ? westW[i].seedH : westW[i].seedL;
              const s2 = w2 === westW[i + 1].highId ? westW[i + 1].seedH : westW[i + 1].seedL;
              playoffs.series.push({
                id: `W_R${nextR}_${i / 2 + 1}`, conf: 'West', round: nextR,
                highId: s1 < s2 ? w1 : w2, lowId: s1 < s2 ? w2 : w1,
                seedH: Math.min(s1, s2), seedL: Math.max(s1, s2),
                highWins: 0, lowWins: 0, winnerId: null, games: []
              });
            }
            playoffs.round = nextR;
          } else if (playoffs.round === 3) {
            const eastChamp = currentRoundSeries.find(s => s.conf === 'East').winnerId;
            const westChamp = currentRoundSeries.find(s => s.conf === 'West').winnerId;
            playoffs.series.push({
              id: 'NBA_FINALS', conf: 'Finals', round: 4,
              highId: eastChamp, lowId: westChamp,
              seedH: 1, seedL: 1,
              highWins: 0, lowWins: 0, winnerId: null, games: []
            });
            playoffs.round = 4;
          } else if (playoffs.round === 4) {
            const finals = currentRoundSeries[0];
            playoffs.championId = finals.winnerId;
            const champRoster = rostersByTeam.get(finals.winnerId) || [];
            const fmvpPlayer = [...champRoster].sort((a, b) => b.ovr - a.ovr)[0];
            let fmvpPts = 0, fmvpReb = 0, fmvpAst = 0, fmvpGp = 0;
            if (fmvpPlayer && finals.games) {
              finals.games.forEach(g => {
                const lines = [...(g.boxScore?.home || []), ...(g.boxScore?.away || [])];
                const line = lines.find(l => l.playerId === fmvpPlayer.id);
                if (line) {
                  fmvpPts += line.pts;
                  fmvpReb += line.reb;
                  fmvpAst += line.ast;
                  fmvpGp += 1;
                }
              });
            }
            const gp = Math.max(1, fmvpGp);
            playoffs.fmvp = fmvpPlayer ? {
              id: fmvpPlayer.id,
              name: fmvpPlayer.name,
              teamId: finals.winnerId,
              ovr: fmvpPlayer.ovr,
              ppg: (fmvpPts / gp).toFixed(1),
              rpg: (fmvpReb / gp).toFixed(1),
              apg: (fmvpAst / gp).toFixed(1)
            } : null;
          }
        }
      };

      if (mode === 'game') {
        simOneStep();
      } else if (mode === 'round') {
        const startR = playoffs.round;
        let safety = 0;
        while (playoffs.round === startR && !playoffs.championId && safety < 10) {
          simOneStep();
          safety++;
        }
      } else if (mode === 'all') {
        let safety = 0;
        while (!playoffs.championId && safety < 40) {
          simOneStep();
          safety++;
        }
      }

      // If champion crowned, transition to Offseason Phase 1 (Awards)
      if (playoffs.championId) {
        return transitionToAwards(prev, playoffs);
      }

      return { ...prev, playoffs };
    });
  };

  // ==========================================================================
  // OFFSEASON PHASE TRANSITIONS
  // ==========================================================================
  function transitionToAwards(prev, playoffs) {
    const teamsMap = new Map(prev.teams.map(t => [t.id, t]));
    const activePlayers = prev.players.filter(p => p.teamId && p.stats.gp >= 40);

    const mvpScore = p => {
      const t = teamsMap.get(p.teamId);
      const ppg = p.stats.pts / p.stats.gp;
      const rpg = p.stats.reb / p.stats.gp;
      const apg = p.stats.ast / p.stats.gp;
      return ppg * 1.1 + rpg * 0.65 + apg * 0.9 + (t ? t.wins * 0.28 : 0);
    };

    const dpoyScore = p => {
      const t = teamsMap.get(p.teamId);
      const spg = p.stats.stl / p.stats.gp;
      const bpg = p.stats.blk / p.stats.gp;
      return p.ratings.defense * 0.5 + spg * 8 + bpg * 9 + (t ? t.wins * 0.2 : 0);
    };

    const sortedMvp = [...activePlayers].sort((a, b) => mvpScore(b) - mvpScore(a));
    const sortedDpoy = [...activePlayers].sort((a, b) => dpoyScore(b) - dpoyScore(a));

    const mvp = sortedMvp[0];
    const dpoy = sortedDpoy[0];
    const allNba1 = sortedMvp.slice(0, 5);
    const allNba2 = sortedMvp.slice(5, 10);
    const allNba3 = sortedMvp.slice(10, 15);

    // Update career accolades
    const updatedPlayers = prev.players.map(p => {
      const cs = { ...p.careerStats };
      if (p.teamId === playoffs.championId) cs.rings += 1;
      if (mvp && p.id === mvp.id) cs.mvps += 1;
      if (allNba1.some(x => x.id === p.id) || allNba2.some(x => x.id === p.id) || allNba3.some(x => x.id === p.id)) cs.allNba += 1;
      return { ...p, careerStats: cs };
    });

    const champTeam = teamsMap.get(playoffs.championId);
    const finalsSeries = playoffs.series.find(s => s.round === 4);
    const runnerUpId = finalsSeries
      ? (finalsSeries.highId === playoffs.championId ? finalsSeries.lowId : finalsSeries.highId)
      : null;
    const runnerUpTeam = runnerUpId ? teamsMap.get(runnerUpId) : null;
    const seriesScore = finalsSeries
      ? `${Math.max(finalsSeries.highWins, finalsSeries.lowWins)}-${Math.min(finalsSeries.highWins, finalsSeries.lowWins)}`
      : '4-0';

    const newChampRecord = {
      season: prev.season,
      teamId: champTeam.id,
      teamName: `${champTeam.city} ${champTeam.name}`,
      record: `${champTeam.wins}-${champTeam.losses}`,
      mvpName: mvp ? mvp.name : 'N/A',
      fmvpName: playoffs.fmvp ? playoffs.fmvp.name : 'N/A'
    };

    setChampModalData({
      season: prev.season,
      champion: champTeam,
      runnerUp: runnerUpTeam,
      seriesScore,
      fmvp: playoffs.fmvp,
      isUserChamp: champTeam.id === prev.userTeamId
    });
    setActiveTab('offseason');

    return {
      ...prev,
      phase: 'OFFSEASON_AWARDS',
      players: updatedPlayers,
      playoffs,
      offseason: {
        ...prev.offseason,
        awards: {
          champion: champTeam,
          fmvp: playoffs.fmvp,
          mvp,
          dpoy,
          allNba1,
          allNba2,
          allNba3
        }
      },
      history: {
        ...prev.history,
        champions: [newChampRecord, ...prev.history.champions]
      }
    };
  }

  const proceedToGmReview = () => {
    setLeague(prev => {
      const uTeam = prev.teams.find(t => t.id === prev.userTeamId);
      const madePlayoffs = prev.playoffs.series.some(s => s.highId === uTeam.id || s.lowId === uTeam.id);
      const wonTitle = prev.playoffs.championId === uTeam.id;

      let delta = 0;
      let verdict = '';
      if (wonTitle) {
        delta = 30;
        verdict = 'Championship Glory! The ownership group is ecstatic.';
      } else if (uTeam.expectation === 'Contender') {
        if (uTeam.wins >= 50 && madePlayoffs) { delta = 10; verdict = 'Strong contending season. Ownership is pleased.'; }
        else if (madePlayoffs) { delta = -5; verdict = 'Made the playoffs, but ownership expected a deeper title run.'; }
        else { delta = -35; verdict = 'Disaster! Missing the playoffs as a contender puts your job in grave danger.'; }
      } else if (uTeam.expectation === 'Playoffs') {
        if (madePlayoffs) { delta = 15; verdict = 'Playoff berth achieved! Ownership is happy with the direction.'; }
        else if (uTeam.wins >= 36) { delta = -10; verdict = 'Fell just short of the postseason. Pressure is mounting.'; }
        else { delta = -25; verdict = 'Disappointing season well below playoff expectations.'; }
      } else {
        // Rebuild
        if (madePlayoffs) { delta = 25; verdict = 'Ahead of schedule! Reaching the playoffs during a rebuild is huge.'; }
        else if (uTeam.wins >= 24) { delta = 5; verdict = 'Solid developmental year for the rebuild.'; }
        else { delta = -12; verdict = 'Rough tanking year. Ownership wants to see progress soon.'; }
      }

      const newSec = clamp(prev.gm.jobSecurity + delta, 0, 100);
      const fired = newSec <= 15;
      let jobOffers = [];
      if (fired) {
        const otherTeams = prev.teams.filter(t => t.id !== uTeam.id).sort(() => 0.5 - Math.random()).slice(0, 4);
        jobOffers = otherTeams.map(t => t.id);
      }

      return {
        ...prev,
        phase: 'OFFSEASON_GM_REVIEW',
        gm: {
          ...prev.gm,
          wins: prev.gm.wins + uTeam.wins,
          losses: prev.gm.losses + uTeam.losses,
          playoffAppearances: prev.gm.playoffAppearances + (madePlayoffs ? 1 : 0),
          titles: prev.gm.titles + (wonTitle ? 1 : 0),
          seasonsCoached: prev.gm.seasonsCoached + 1,
          jobSecurity: fired ? 65 : newSec,
          fired,
          jobOffers
        },
        offseason: {
          ...prev.offseason,
          gmReview: { wins: uTeam.wins, losses: uTeam.losses, madePlayoffs, wonTitle, delta, verdict, newSec, fired }
        }
      };
    });
  };

  const acceptJobOffer = (newTeamId) => {
    setLeague(prev => ({
      ...prev,
      userTeamId: newTeamId,
      gm: { ...prev.gm, fired: false, jobOffers: [], jobSecurity: 70 }
    }));
    showToast('Signed with your new franchise!', 'success');
  };

  const proceedToProgression = () => {
    setLeague(prev => {
      const progLog = [];
      const retirements = [];
      const newHof = [...prev.history.hallOfFame];

      const nextPlayers = [];
      prev.players.forEach(p => {
        const newAge = p.age + 1;
        // Retirement check
        const retireChance = newAge >= 39 ? 0.85 : newAge >= 37 ? 0.5 : newAge >= 35 && p.ovr < 78 ? 0.45 : 0;
        if (Math.random() < retireChance) {
          retirements.push({ name: p.name, pos: p.pos, age: newAge, ovr: p.ovr, teamId: p.teamId });
          // Hall of Fame check
          const hofScore = p.careerStats.pts / 1000 + p.careerStats.rings * 4 + p.careerStats.mvps * 6 + p.careerStats.allNba * 2 + (p.ovr >= 88 ? 8 : 0);
          if (hofScore >= 12 || p.careerStats.mvps >= 1 || p.careerStats.rings >= 3) {
            newHof.unshift({
              name: p.name,
              pos: p.pos,
              retiredSeason: prev.season,
              pts: p.careerStats.pts,
              reb: p.careerStats.reb,
              ast: p.careerStats.ast,
              rings: p.careerStats.rings,
              mvps: p.careerStats.mvps
            });
          }
          return;
        }

        // Progression / Regression
        let delta = 0;
        if (newAge <= 24) {
          const room = Math.max(0, p.pot - p.ovr);
          delta = room > 0 ? randInt(1, Math.min(5, Math.ceil(room * 0.65))) : randInt(0, 1);
        } else if (newAge <= 29) {
          delta = randInt(-1, 2);
        } else if (newAge <= 33) {
          delta = randInt(-3, 0);
        } else {
          delta = randInt(-5, -1);
        }

        const newRatings = { ...p.ratings };
        Object.keys(newRatings).forEach(k => {
          newRatings[k] = clamp(newRatings[k] + delta + randInt(-1, 1), 40, 99);
        });
        const newOvr = clamp(p.ovr + delta, 55, 99);
        const newYears = p.teamId ? p.years - 1 : 0;
        const becameFA = p.teamId && newYears <= 0;

        if (p.teamId === prev.userTeamId && (delta !== 0 || becameFA)) {
          progLog.push({ name: p.name, pos: p.pos, oldOvr: p.ovr, newOvr, delta, becameFA });
        }

        nextPlayers.push({
          ...p,
          age: newAge,
          ovr: newOvr,
          pot: Math.max(newOvr, p.pot),
          ratings: newRatings,
          years: becameFA ? 0 : newYears,
          teamId: becameFA ? null : p.teamId,
          lastSeasonStats: p.stats.gp > 0 ? { ...p.stats } : p.lastSeasonStats,
          stats: { gp: 0, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0 }
        });
      });

      return {
        ...prev,
        phase: 'OFFSEASON_PROGRESSION',
        players: nextPlayers,
        offseason: {
          ...prev.offseason,
          progressionLog: progLog.sort((a, b) => b.delta - a.delta),
          retirements
        },
        history: {
          ...prev.history,
          hallOfFame: newHof
        }
      };
    });
  };

  const proceedToDraft = () => {
    setLeague(prev => {
      // Build 60-player Rookie Class
      const draftClass = [];
      for (let i = 0; i < 60; i++) {
        const tier = i < 5 ? 'top' : i < 15 ? 'lotto' : i < 30 ? 'first' : 'second';
        const ovr = tier === 'top' ? randInt(77, 83) : tier === 'lotto' ? randInt(73, 79) : tier === 'first' ? randInt(70, 76) : randInt(66, 72);
        const pot = clamp(ovr + (tier === 'top' ? randInt(10, 16) : tier === 'lotto' ? randInt(7, 13) : randInt(4, 10)), ovr, 98);
        const age = randInt(19, 22);
        const p = generatePlayer(null, POSITIONS[i % 5], ovr, pot, age);
        p.years = 4;
        p.salary = Number(Math.max(1.8, (11 - i * 0.16)).toFixed(1));
        draftClass.push(p);
      }
      draftClass.sort((a, b) => (b.ovr * 0.6 + b.pot * 0.4) - (a.ovr * 0.6 + a.pot * 0.4));

      // Draft Order: worst records first (with slight lottery shuffle for bottom 14)
      const sortedTeams = [...prev.teams].sort((a, b) => a.wins - b.wins);
      const lottery = sortedTeams.slice(0, 14);
      // Simple lottery bump for 3 random teams
      for (let i = 0; i < 3; i++) {
        const idx = randInt(0, 9);
        const [moved] = lottery.splice(idx, 1);
        lottery.unshift(moved);
      }
      const orderTeamIds = [...lottery, ...sortedTeams.slice(14)].map(t => t.id);

      // Map to actual pick owners for prev.season
      const draftOrder = [];
      [1, 2].forEach(round => {
        orderTeamIds.forEach((origId, idx) => {
          const pick = prev.draftPicks.find(pk => pk.year === prev.season && pk.round === round && pk.originalTeamId === origId);
          draftOrder.push({
            pickNum: (round - 1) * 30 + idx + 1,
            round,
            originalTeamId: origId,
            ownerTeamId: pick ? pick.ownerTeamId : origId,
            selectedPlayer: null
          });
        });
      });

      return {
        ...prev,
        phase: 'OFFSEASON_DRAFT',
        offseason: {
          ...prev.offseason,
          draftClass,
          draftOrder,
          currentPickIdx: 0
        }
      };
    });
  };

  const makeDraftPick = (playerId) => {
    setLeague(prev => {
      const { draftOrder, draftClass, currentPickIdx } = prev.offseason;
      if (currentPickIdx >= draftOrder.length) return prev;
      const currentSlot = draftOrder[currentPickIdx];
      const rookie = draftClass.find(p => p.id === playerId);
      if (!rookie) return prev;

      const signedRookie = { ...rookie, teamId: currentSlot.ownerTeamId, years: 4 };
      const newOrder = [...draftOrder];
      newOrder[currentPickIdx] = { ...currentSlot, selectedPlayer: signedRookie };

      return {
        ...prev,
        players: [...prev.players, signedRookie],
        offseason: {
          ...prev.offseason,
          draftOrder: newOrder,
          draftClass: draftClass.filter(p => p.id !== playerId),
          currentPickIdx: currentPickIdx + 1
        }
      };
    });
  };

  const simDraft = (untilUserPick = true) => {
    setLeague(prev => {
      let { draftOrder, draftClass, currentPickIdx } = prev.offseason;
      draftOrder = [...draftOrder];
      draftClass = [...draftClass];
      const addedPlayers = [];

      while (currentPickIdx < draftOrder.length && draftClass.length > 0) {
        const slot = draftOrder[currentPickIdx];
        if (untilUserPick && slot.ownerTeamId === prev.userTeamId) break;
        // CPU picks best available
        const best = draftClass.shift();
        const signed = { ...best, teamId: slot.ownerTeamId, years: 4 };
        addedPlayers.push(signed);
        draftOrder[currentPickIdx] = { ...slot, selectedPlayer: signed };
        currentPickIdx++;
      }

      return {
        ...prev,
        players: [...prev.players, ...addedPlayers],
        offseason: {
          ...prev.offseason,
          draftOrder,
          draftClass,
          currentPickIdx
        }
      };
    });
  };

  const proceedToFreeAgency = () => {
    setLeague(prev => ({
      ...prev,
      phase: 'OFFSEASON_FREE_AGENCY',
      offseason: {
        ...prev.offseason,
        faDay: 1,
        faOffers: {},
        faLog: []
      }
    }));
  };

  const submitFaOffer = () => {
    if (!faOfferTarget) return;
    if (userCapUsed + faOfferSalary > SALARY_CAP) {
      showToast('Offer exceeds the $140M Hard Salary Cap!', 'error');
      return;
    }
    setLeague(prev => ({
      ...prev,
      offseason: {
        ...prev.offseason,
        faOffers: {
          ...prev.offseason.faOffers,
          [faOfferTarget.id]: { salary: faOfferSalary, years: faOfferYears }
        }
      }
    }));
    showToast(`Submitted ${faOfferYears}yr / $${faOfferSalary}M offer to ${faOfferTarget.name}`, 'success');
    setFaOfferTarget(null);
  };

  const advanceFaDay = () => {
    setLeague(prev => {
      const { faDay, faOffers, faLog } = prev.offseason;
      const newLog = [...faLog];
      let players = [...prev.players];
      const teamCaps = new Map();
      prev.teams.forEach(t => {
        const used = players.filter(p => p.teamId === t.id).reduce((s, p) => s + p.salary, 0);
        teamCaps.set(t.id, used);
      });

      const freeAgents = players.filter(p => p.teamId === null).sort((a, b) => b.ovr - a.ovr);
      const userTeamObj = prev.teams.find(t => t.id === prev.userTeamId);

      // Process user offers first + CPU signings
      freeAgents.forEach(fa => {
        const asking = calcDesiredSalary(fa);
        const userOffer = faOffers[fa.id];

        if (userOffer) {
          const capUsed = teamCaps.get(prev.userTeamId);
          const interest = clamp(Math.round((userOffer.salary / asking) * 65 + (userTeamObj.wins / 82) * 25 + userOffer.years * 3), 10, 100);
          if (capUsed + userOffer.salary <= SALARY_CAP && (interest >= 72 || (faDay >= 3 && interest >= 55))) {
            const idx = players.findIndex(p => p.id === fa.id);
            players[idx] = { ...fa, teamId: prev.userTeamId, salary: userOffer.salary, years: userOffer.years };
            teamCaps.set(prev.userTeamId, capUsed + userOffer.salary);
            newLog.unshift(`Day ${faDay}: ${fa.name} (${fa.ovr} OVR) signed with ${userTeamObj.city} (${userOffer.years}yr / $${userOffer.salary}M)`);
            return;
          }
        }

        // CPU signing chance
        if (Math.random() < (faDay * 0.22)) {
          const eligibleCpu = prev.teams.filter(t => t.id !== prev.userTeamId && (teamCaps.get(t.id) + asking <= SALARY_CAP));
          if (eligibleCpu.length > 0) {
            const dest = eligibleCpu[randInt(0, eligibleCpu.length - 1)];
            const idx = players.findIndex(p => p.id === fa.id);
            const yrs = randInt(1, 3);
            players[idx] = { ...fa, teamId: dest.id, salary: asking, years: yrs };
            teamCaps.set(dest.id, teamCaps.get(dest.id) + asking);
            if (fa.ovr >= 78) {
              newLog.unshift(`Day ${faDay}: ${fa.name} (${fa.ovr} OVR) signed with ${dest.city} (${yrs}yr / $${asking}M)`);
            }
          }
        }
      });

      if (faDay >= 4) {
        // Start Next Season!
        return startNextSeason(prev, players);
      }

      return {
        ...prev,
        players,
        offseason: {
          ...prev.offseason,
          faDay: faDay + 1,
          faOffers: {},
          faLog: newLog.slice(0, 30)
        }
      };
    });
  };

  function startNextSeason(prev, currentPlayers) {
    let players = [...currentPlayers];
    const nextSeasonYear = prev.season + 1;

    // Ensure every team has at least 10 players & balanced minutes
    prev.teams.forEach(t => {
      let roster = players.filter(p => p.teamId === t.id);
      while (roster.length < MIN_ROSTER_SIZE) {
        const filler = generatePlayer(t.id, POSITIONS[roster.length % 5], randInt(67, 72), 74, randInt(23, 30), null, 1.5);
        filler.years = 1;
        players.push(filler);
        roster.push(filler);
      }
      const balanced = autoBalanceMinutes(roster);
      const balMap = new Map(balanced.map(p => [p.id, p]));
      players = players.map(p => balMap.has(p.id) ? balMap.get(p.id) : p);
    });

    // Reset team records & update expectations based on team OVR
    const nextTeams = prev.teams.map(t => {
      const str = getTeamStrength(players.filter(p => p.teamId === t.id));
      const exp = str.ovr >= 83 ? 'Contender' : str.ovr >= 78 ? 'Playoffs' : 'Rebuild';
      return { ...t, wins: 0, losses: 0, streak: 0, expectation: exp };
    });

    // Add future draft picks for nextSeasonYear + 1
    const newPicks = prev.draftPicks.filter(pk => pk.year >= nextSeasonYear);
    nextTeams.forEach(t => {
      newPicks.push({ id: `${nextSeasonYear + 1}_R1_${t.id}`, year: nextSeasonYear + 1, round: 1, originalTeamId: t.id, ownerTeamId: t.id });
      newPicks.push({ id: `${nextSeasonYear + 1}_R2_${t.id}`, year: nextSeasonYear + 1, round: 2, originalTeamId: t.id, ownerTeamId: t.id });
    });

    setActiveTab('hub');
    showToast(`Season ${nextSeasonYear} is underway!`, 'success');

    return {
      ...prev,
      season: nextSeasonYear,
      day: 1,
      phase: 'REGULAR_SEASON',
      teams: nextTeams,
      players,
      draftPicks: newPicks,
      schedule: generateSchedule(nextTeams),
      playoffs: null
    };
  }

  // ==========================================================================
  // ROSTER & TRADE HANDLERS
  // ==========================================================================
  const updatePlayerRotation = (playerId, field, value) => {
    setLeague(prev => ({
      ...prev,
      players: prev.players.map(p => p.id === playerId ? { ...p, [field]: value } : p)
    }));
  };

  const handleAutoBalanceUser = () => {
    const balanced = autoBalanceMinutes(userRoster);
    const map = new Map(balanced.map(p => [p.id, p]));
    setLeague(prev => ({
      ...prev,
      players: prev.players.map(p => map.has(p.id) ? map.get(p.id) : p)
    }));
    showToast('Rotation auto-balanced to 240 minutes.', 'success');
  };

  // Trade Machine Calculations
  const tradeEvaluation = useMemo(() => {
    if (!tradePartnerId) return null;
    const uPlayers = league.players.filter(p => userTradePlayers.includes(p.id));
    const cPlayers = league.players.filter(p => cpuTradePlayers.includes(p.id));
    const uPicks = league.draftPicks.filter(pk => userTradePicks.includes(pk.id));
    const cPicks = league.draftPicks.filter(pk => cpuTradePicks.includes(pk.id));

    const uSalOut = uPlayers.reduce((s, p) => s + p.salary, 0);
    const cSalOut = cPlayers.reduce((s, p) => s + p.salary, 0);

    const cpuRoster = league.players.filter(p => p.teamId === tradePartnerId);
    const cpuCapUsed = cpuRoster.reduce((s, p) => s + p.salary, 0);

    const newUserCap = Number((userCapUsed - uSalOut + cSalOut).toFixed(1));
    const newCpuCap = Number((cpuCapUsed - cSalOut + uSalOut).toFixed(1));

    const uValOut = uPlayers.reduce((s, p) => s + calcTradeValue(p), 0) + uPicks.reduce((s, pk) => s + calcPickValue(pk), 0);
    const cValOut = cPlayers.reduce((s, p) => s + calcTradeValue(p), 0) + cPicks.reduce((s, pk) => s + calcPickValue(pk), 0);

    const interest = cValOut === 0 && uValOut === 0 ? 0 : cValOut === 0 ? 100 : clamp(Math.round((uValOut / (cValOut * 1.05)) * 100), 0, 100);
    const capLegal = newUserCap <= SALARY_CAP && newCpuCap <= SALARY_CAP;
    const hasAssets = (uPlayers.length + uPicks.length > 0) && (cPlayers.length + cPicks.length > 0);

    return { uSalOut, cSalOut, newUserCap, newCpuCap, uValOut, cValOut, interest, capLegal, hasAssets };
  }, [tradePartnerId, userTradePlayers, userTradePicks, cpuTradePlayers, cpuTradePicks, league.players, league.draftPicks, userCapUsed]);

  const executeTrade = () => {
    if (!tradeEvaluation || !tradeEvaluation.hasAssets) return;
    if (!tradeEvaluation.capLegal) {
      showToast('Trade violates the $140M Hard Salary Cap.', 'error');
      return;
    }
    if (tradeEvaluation.interest < 95) {
      showToast('CPU rejected the offer. Increase trade interest to 95%+.', 'error');
      return;
    }

    setLeague(prev => {
      const updatedPlayers = prev.players.map(p => {
        if (userTradePlayers.includes(p.id)) return { ...p, teamId: tradePartnerId };
        if (cpuTradePlayers.includes(p.id)) return { ...p, teamId: prev.userTeamId };
        return p;
      });
      const updatedPicks = prev.draftPicks.map(pk => {
        if (userTradePicks.includes(pk.id)) return { ...pk, ownerTeamId: tradePartnerId };
        if (cpuTradePicks.includes(pk.id)) return { ...pk, ownerTeamId: prev.userTeamId };
        return pk;
      });
      return { ...prev, players: updatedPlayers, draftPicks: updatedPicks };
    });

    setUserTradePlayers([]);
    setUserTradePicks([]);
    setCpuTradePlayers([]);
    setCpuTradePicks([]);
    showToast('Trade completed successfully!', 'success');
  };

  // JSON Export / Import
  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(league, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nNBA_sim_${league.season}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('League JSON exported!', 'success');
  };

  const handleImportJson = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (parsed.teams && parsed.players) {
          setLeague(parsed);
          setShowSettingsModal(false);
          showToast('Custom League JSON imported!', 'success');
        } else {
          showToast('Invalid league JSON format.', 'error');
        }
      } catch {
        showToast('Could not parse JSON file.', 'error');
      }
    };
    reader.readAsText(file);
  };

  const handleResetDynasty = () => {
    const fresh = createInitialLeague();
    setLeague(fresh);
    setConfirmReset(false);
    setShowSettingsModal(false);
    setActiveTab('hub');
    showToast('Started a brand new dynasty.', 'info');
  };

  // ==========================================================================
  // RENDER: TEAM SELECTION SCREEN (SETUP)
  // ==========================================================================
  if (league.phase === 'SETUP' || !league.userTeamId) {
    return (
      <div className="min-h-screen bg-zinc-950 text-zinc-100 p-4 sm:p-8 font-sans">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 border-b border-zinc-800 pb-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <Trophy className="w-6 h-6" />
                </div>
                <h1 className="text-3xl font-bold tracking-tight text-white">nNBA sim</h1>
              </div>
              <p className="text-zinc-400 text-sm">Select your franchise to begin your GM career. 30 teams • 82 games • $140M Hard Cap.</p>
            </div>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-sm font-medium transition-colors self-start"
            >
              <Upload className="w-4 h-4 text-sky-400" />
              Import Custom JSON
            </button>
            <input ref={fileInputRef} type="file" accept=".json" onChange={handleImportJson} className="hidden" />
          </div>

          {/* Start Mode Selector: Standard Rosters vs. Fantasy Draft */}
          <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-4 sm:p-5 mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-amber-400 mb-1">Year 1 Start Mode</div>
              <div className="text-sm text-zinc-300">
                {startMode === 'standard'
                  ? 'Start immediately with each franchise’s preset 12-man roster.'
                  : 'Pool all players from all 30 teams into a 10-round snake Fantasy Draft.'}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex p-1 rounded-xl bg-zinc-950 border border-zinc-800">
                <button
                  onClick={() => setStartMode('standard')}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                    startMode === 'standard' ? 'bg-amber-500 text-zinc-950' : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  Standard Rosters
                </button>
                <button
                  onClick={() => setStartMode('fantasy')}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-1.5 ${
                    startMode === 'fantasy' ? 'bg-amber-500 text-zinc-950' : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  <Sparkles className="w-4 h-4" /> Fantasy Draft
                </button>
              </div>

              {startMode === 'fantasy' && (
                <div className="flex flex-wrap items-center gap-2 bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-1.5">
                  <span className="text-xs text-zinc-400 font-medium">Draft Order:</span>
                  <button
                    onClick={() => setDraftSlotMode('random')}
                    className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors ${
                      draftSlotMode === 'random' ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40' : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    Randomize
                  </button>
                  <button
                    onClick={() => setDraftSlotMode('custom')}
                    className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors ${
                      draftSlotMode === 'custom' ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40' : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    Pick Slot
                  </button>
                  {draftSlotMode === 'custom' && (
                    <select
                      value={customDraftSlot}
                      onChange={(e) => setCustomDraftSlot(Number(e.target.value))}
                      className="bg-zinc-900 border border-zinc-700 rounded-md px-2 py-1 text-xs font-bold text-amber-300 focus:outline-none focus:border-amber-500"
                    >
                      {Array.from({ length: 30 }, (_, i) => i + 1).map(slot => (
                        <option key={slot} value={slot}>Pick #{slot}</option>
                      ))}
                    </select>
                  )}
                </div>
              )}
            </div>
          </div>

          {['East', 'West'].map(conf => (
            <div key={conf} className="mb-8">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400 mb-3">{conf}ern Conference</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {league.teams.filter(t => t.conf === conf).map(t => {
                  const roster = league.players.filter(p => p.teamId === t.id);
                  const str = getTeamStrength(roster);
                  const capUsed = roster.reduce((s, p) => s + p.salary, 0);
                  const capSpace = Number((SALARY_CAP - capUsed).toFixed(1));
                  const star = [...roster].sort((a, b) => b.ovr - a.ovr)[0];

                  return (
                    <button
                      key={t.id}
                      onClick={() => handleSelectTeam(t.id)}
                      className="group text-left bg-zinc-900/80 hover:bg-zinc-900 border border-zinc-800 hover:border-amber-500/50 rounded-xl p-4 transition-all flex flex-col justify-between"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-10 h-10 rounded-lg flex items-center justify-center font-bold text-xs text-white shadow-inner"
                            style={{ backgroundColor: t.color }}
                          >
                            {t.id}
                          </div>
                          <div>
                            <div className="font-semibold text-zinc-100 group-hover:text-amber-400 transition-colors">
                              {t.city} {t.name}
                            </div>
                            <div className="text-xs text-zinc-400">Star: {star?.name} ({star?.ovr})</div>
                          </div>
                        </div>
                        <span className={`px-2 py-0.5 rounded text-xs font-bold border tabular-nums ${getOvrBadgeColor(str.ovr)}`}>
                          {str.ovr} OVR
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs pt-2 border-t border-zinc-800/80">
                        <span className="text-zinc-400">
                          Cap Space: <span className="text-emerald-400 font-medium tabular-nums">${capSpace}M</span>
                        </span>
                        <span className={`px-2 py-0.5 rounded-full font-medium ${
                          t.expectation === 'Contender' ? 'bg-amber-500/15 text-amber-400' :
                          t.expectation === 'Playoffs' ? 'bg-sky-500/15 text-sky-400' :
                          'bg-zinc-800 text-zinc-300'
                        }`}>
                          {t.expectation}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ==========================================================================
  // RENDER: YEAR 1 FANTASY DRAFT ROOM
  // ==========================================================================
  if (league.phase === 'FANTASY_DRAFT' && league.fantasyDraft) {
    const fd = league.fantasyDraft;
    const currentSlot = fd.order[fd.currentPickIdx];
    const onClockTeam = currentSlot ? league.teams.find(t => t.id === currentSlot.teamId) : null;
    const isUserOnClock = currentSlot?.teamId === league.userTeamId;
    const upcomingSlots = fd.order.slice(fd.currentPickIdx, fd.currentPickIdx + 6);

    const availablePool = league.players
      .filter(p => p.teamId === null)
      .filter(p => fdPosFilter === 'ALL' || p.pos === fdPosFilter)
      .filter(p => !fdSearch.trim() || p.name.toLowerCase().includes(fdSearch.trim().toLowerCase()))
      .sort((a, b) => {
        if (fdSortBy === 'pot') return (b.pot - a.pot) || (b.ovr - a.ovr);
        if (fdSortBy === 'age') return (a.age - b.age) || (b.ovr - a.ovr);
        if (fdSortBy === 'salary') return (a.salary - b.salary) || (b.ovr - a.ovr);
        return (b.ovr - a.ovr) || (b.pot - a.pot);
      });

    return (
      <div className="min-h-screen bg-zinc-950 text-zinc-100 p-4 sm:p-6 font-sans">
        {/* Toast Notification */}
        {toast && (
          <div className={`fixed top-4 right-4 z-50 px-4 py-3 rounded-xl border shadow-xl flex items-center gap-2.5 text-sm font-medium ${
            toast.type === 'success' ? 'bg-emerald-950/95 border-emerald-500/40 text-emerald-200' :
            toast.type === 'error' ? 'bg-rose-950/95 border-rose-500/40 text-rose-200' :
            'bg-zinc-900/95 border-zinc-700 text-zinc-200'
          }`}>
            {toast.type === 'success' ? <Check className="w-4 h-4 text-emerald-400" /> :
             toast.type === 'error' ? <AlertTriangle className="w-4 h-4 text-rose-400" /> :
             <Activity className="w-4 h-4 text-amber-400" />}
            {toast.msg}
          </div>
        )}

        <div className="max-w-7xl mx-auto space-y-5">
          {/* Top Draft Header & Controls */}
          <div className={`rounded-2xl p-4 sm:p-5 border transition-colors ${
            isUserOnClock ? 'bg-amber-500/10 border-amber-500/50' : 'bg-zinc-900/90 border-zinc-800'
          }`}>
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-sm text-white shadow-inner shrink-0"
                  style={{ backgroundColor: onClockTeam?.color || '#f59e0b' }}
                >
                  {onClockTeam?.id}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                      Round {currentSlot?.round} of {fd.rounds} • Pick #{currentSlot?.pickNum} / {fd.order.length}
                    </span>
                    {isUserOnClock && (
                      <span className="px-2 py-0.5 rounded-full bg-amber-500 text-zinc-950 text-[10px] font-extrabold uppercase animate-pulse">
                        You Are On The Clock!
                      </span>
                    )}
                  </div>
                  <h1 className="text-xl font-bold text-white mt-0.5">
                    {onClockTeam?.city} {onClockTeam?.name}
                  </h1>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => simFantasyDraft('next')}
                  className="px-3.5 py-2.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-100 font-medium text-sm transition-colors"
                >
                  Sim Next Pick
                </button>
                <button
                  onClick={() => simFantasyDraft('toUser')}
                  disabled={isUserOnClock}
                  className="px-4 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:bg-zinc-800 disabled:text-zinc-500 text-zinc-950 font-semibold text-sm transition-colors"
                >
                  Sim to My Pick
                </button>
                <button
                  onClick={() => simFantasyDraft('all')}
                  className="px-4 py-2.5 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/30 text-emerald-300 font-medium text-sm transition-colors"
                >
                  Auto-Draft Rest
                </button>
              </div>
            </div>

            {/* Upcoming Pick Order Strip */}
            <div className="mt-4 pt-3 border-t border-zinc-800/80 flex items-center gap-2 overflow-x-auto pb-1">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 shrink-0 mr-1">Up Next:</span>
              {upcomingSlots.map((slot, idx) => {
                const isUser = slot.teamId === league.userTeamId;
                return (
                  <div
                    key={slot.pickNum}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium shrink-0 border tabular-nums ${
                      idx === 0
                        ? 'bg-amber-500/20 border-amber-500/50 text-amber-300 font-bold'
                        : isUser
                        ? 'bg-sky-500/15 border-sky-500/40 text-sky-300'
                        : 'bg-zinc-950 border-zinc-800 text-zinc-400'
                    }`}
                  >
                    #{slot.pickNum} {slot.teamId} {isUser ? '(YOU)' : ''}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile Tab Switcher */}
          <div className="flex lg:hidden gap-2 bg-zinc-900 p-1 rounded-xl border border-zinc-800">
            {[
              { id: 'pool', label: `Pool (${availablePool.length})` },
              { id: 'roster', label: `My Roster (${userRoster.length}/10)` },
              { id: 'picks', label: `Recent Picks` }
            ].map(t => (
              <button
                key={t.id}
                onClick={() => setFdMobileTab(t.id)}
                className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-colors ${
                  fdMobileTab === t.id ? 'bg-amber-500 text-zinc-950' : 'text-zinc-400'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Main Grid: Available Pool (Left) + My Roster & Recent Picks (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Available Player Pool */}
            <div className={`lg:col-span-2 bg-zinc-900/80 border border-zinc-800 rounded-2xl overflow-hidden flex flex-col ${fdMobileTab !== 'pool' ? 'hidden lg:flex' : 'flex'}`}>
              <div className="p-4 border-b border-zinc-800 space-y-3 bg-zinc-950/40">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={fdSearch}
                      onChange={(e) => setFdSearch(e.target.value)}
                      placeholder="Search available players..."
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg pl-9 pr-3 py-2 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-zinc-400">Sort:</span>
                    <select
                      value={fdSortBy}
                      onChange={(e) => setFdSortBy(e.target.value)}
                      className="bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-2 text-xs font-medium text-zinc-200 focus:outline-none focus:border-amber-500"
                    >
                      <option value="ovr">Overall (OVR)</option>
                      <option value="pot">Potential (POT)</option>
                      <option value="age">Youngest Age</option>
                      <option value="salary">Lowest Salary</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {['ALL', ...POSITIONS].map(pos => (
                    <button
                      key={pos}
                      onClick={() => setFdPosFilter(pos)}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                        fdPosFilter === pos
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                          : 'bg-zinc-950 text-zinc-400 border border-zinc-800 hover:text-zinc-200'
                      }`}
                    >
                      {pos}
                    </button>
                  ))}
                </div>
              </div>

              <div className="overflow-x-auto max-h-[62vh] overflow-y-auto">
                <table className="w-full text-sm text-left border-collapse">
                  <thead className="bg-zinc-950 text-xs uppercase text-zinc-400 sticky top-0 z-10">
                    <tr>
                      <th className="p-3">Player</th>
                      <th className="p-3">OVR / POT</th>
                      <th className="p-3">OFF / DEF</th>
                      <th className="p-3">Contract</th>
                      <th className="p-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/60">
                    {availablePool.slice(0, 80).map(p => {
                      const { off, def } = calcOffDef(p);
                      const offG = getLetterGrade(off);
                      const defG = getLetterGrade(def);
                      const overCap = userCapUsed + p.salary > SALARY_CAP;
                      return (
                        <tr key={p.id} className="hover:bg-zinc-800/30 transition-colors">
                          <td className="p-3">
                            <div className="font-semibold text-zinc-100">{p.name}</div>
                            <div className="text-xs text-zinc-500">{p.pos} • Age {p.age}</div>
                          </td>
                          <td className="p-3 tabular-nums">
                            <span className={`px-2 py-0.5 rounded text-xs font-bold border ${getOvrBadgeColor(p.ovr)}`}>{p.ovr}</span>
                            <span className="text-xs text-zinc-400 ml-1.5">/ {p.pot}</span>
                          </td>
                          <td className="p-3">
                            <div className="flex gap-1">
                              <span className={`px-1.5 py-0.5 rounded text-[11px] font-bold border ${offG.color}`}>{offG.grade}</span>
                              <span className={`px-1.5 py-0.5 rounded text-[11px] font-bold border ${defG.color}`}>{defG.grade}</span>
                            </div>
                          </td>
                          <td className="p-3 tabular-nums text-xs">
                            <div className={overCap ? 'text-rose-400 font-semibold' : 'text-zinc-200 font-medium'}>${p.salary}M</div>
                            <div className="text-zinc-500">{p.years} yr{p.years !== 1 ? 's' : ''}</div>
                          </td>
                          <td className="p-3 text-right">
                            <button
                              disabled={!isUserOnClock || overCap}
                              onClick={() => makeFantasyPick(p.id)}
                              className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:bg-zinc-800 disabled:text-zinc-600 text-zinc-950 font-semibold text-xs transition-colors"
                            >
                              {overCap ? 'Over Cap' : 'Draft'}
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Right Sidebar: My Drafted Roster + Recent Picks */}
            <div className="space-y-5">
              {/* My Drafted Roster */}
              <div className={`bg-zinc-900/80 border border-zinc-800 rounded-2xl p-4 space-y-3 ${fdMobileTab !== 'roster' ? 'hidden lg:block' : 'block'}`}>
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-sm text-white">My Drafted Roster ({userRoster.length}/10)</h3>
                  <span className={`text-xs font-bold tabular-nums ${userCapSpace < 10 ? 'text-amber-400' : 'text-emerald-400'}`}>
                    ${userCapSpace}M Left
                  </span>
                </div>

                {/* Cap Space Progress Bar */}
                <div className="w-full bg-zinc-950 h-2 rounded-full overflow-hidden border border-zinc-800">
                  <div
                    className={`h-full transition-all ${userCapUsed > SALARY_CAP * 0.9 ? 'bg-amber-400' : 'bg-emerald-500'}`}
                    style={{ width: `${clamp((userCapUsed / SALARY_CAP) * 100, 0, 100)}%` }}
                  />
                </div>

                {/* Position Checklist */}
                <div className="grid grid-cols-5 gap-1.5 pt-1">
                  {POSITIONS.map(pos => {
                    const count = userRoster.filter(p => p.pos === pos).length;
                    return (
                      <div
                        key={pos}
                        className={`rounded-lg py-1.5 text-center border text-xs font-bold ${
                          count > 0
                            ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                            : 'bg-zinc-950 border-zinc-800 text-zinc-500'
                        }`}
                      >
                        <div>{pos}</div>
                        <div className="text-[10px] font-normal">{count > 0 ? `${count}✓` : '—'}</div>
                      </div>
                    );
                  })}
                </div>

                <div className="space-y-1.5 max-h-56 overflow-y-auto pt-1">
                  {userRoster.length === 0 ? (
                    <p className="text-xs text-zinc-500 text-center py-4">No players drafted yet.</p>
                  ) : (
                    userRoster.map(p => (
                      <div key={p.id} className="flex items-center justify-between p-2 rounded-lg bg-zinc-950/70 border border-zinc-800/70 text-xs">
                        <div>
                          <span className="font-semibold text-zinc-100">{p.name}</span>{' '}
                          <span className="text-zinc-500">({p.pos})</span>
                        </div>
                        <div className="tabular-nums text-zinc-300">
                          <span className="font-bold text-amber-300">{p.ovr}</span> • ${p.salary}M
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Recent Picks Ticker */}
              <div className={`bg-zinc-900/80 border border-zinc-800 rounded-2xl p-4 ${fdMobileTab !== 'picks' ? 'hidden lg:block' : 'block'}`}>
                <h3 className="font-bold text-sm text-white mb-3">Recent Picks</h3>
                <div className="space-y-1.5 max-h-60 overflow-y-auto">
                  {fd.picks.length === 0 ? (
                    <p className="text-xs text-zinc-500 text-center py-4">Draft has just started.</p>
                  ) : (
                    fd.picks.slice(0, 30).map(pk => (
                      <div
                        key={pk.pickNum}
                        className={`flex items-center justify-between p-2 rounded-lg border text-xs ${
                          pk.teamId === league.userTeamId
                            ? 'bg-amber-500/10 border-amber-500/30'
                            : 'bg-zinc-950/60 border-zinc-800/60'
                        }`}
                      >
                        <div className="min-w-0 truncate">
                          <span className="text-zinc-500 tabular-nums mr-1.5">R{pk.round} #{pk.pickNum}</span>
                          <span className="font-bold text-zinc-200 mr-1.5">{pk.teamId}</span>
                          <span className="text-zinc-300">{pk.playerName}</span>
                        </div>
                        <span className="text-zinc-400 tabular-nums shrink-0 ml-2">{pk.pos} • {pk.ovr}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // MAIN APP SHELL (DESKTOP SIDEBAR + MOBILE BOTTOM NAV)
  // ==========================================================================
  const navItems = [
    { id: 'hub', label: 'Hub', icon: Calendar },
    { id: 'roster', label: 'Roster', icon: Users },
    { id: 'standings', label: 'League', icon: Trophy },
    { id: 'trade', label: 'Trade', icon: ArrowLeftRight },
    { id: 'offseason', label: 'Offseason', icon: Sparkles, badge: league.phase.startsWith('OFFSEASON') },
    { id: 'history', label: 'GM & HOF', icon: History },
  ];

  const isOffseason = league.phase.startsWith('OFFSEASON');
  const userTotalMins = userRoster.reduce((s, p) => s + p.minutes, 0);
  const nextUserGame = league.schedule.find(g => !g.played && (g.homeId === userTeam.id || g.awayId === userTeam.id));
  const recentUserGames = league.schedule.filter(g => g.played && (g.homeId === userTeam.id || g.awayId === userTeam.id)).slice(-6).reverse();

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col md:flex-row font-sans">
      {/* Toast Notification */}
      {toast && (
        <div className={`fixed top-4 right-4 z-50 px-4 py-3 rounded-xl border shadow-xl flex items-center gap-2.5 text-sm font-medium animate-fade-in ${
          toast.type === 'success' ? 'bg-emerald-950/95 border-emerald-500/40 text-emerald-200' :
          toast.type === 'error' ? 'bg-rose-950/95 border-rose-500/40 text-rose-200' :
          'bg-zinc-900/95 border-zinc-700 text-zinc-200'
        }`}>
          {toast.type === 'success' ? <Check className="w-4 h-4 text-emerald-400" /> :
           toast.type === 'error' ? <AlertTriangle className="w-4 h-4 text-rose-400" /> :
           <Activity className="w-4 h-4 text-amber-400" />}
          {toast.msg}
        </div>
      )}

      {/* Desktop Left Sidebar */}
      <aside className="hidden md:flex md:w-64 md:flex-col bg-zinc-900/60 border-r border-zinc-800/80 p-4 justify-between shrink-0 sticky top-0 h-screen">
        <div>
          <div className="flex items-center gap-2.5 px-2 mb-6">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Trophy className="w-4 h-4" />
            </div>
            <div>
              <div className="font-bold text-sm tracking-tight text-white">nNBA sim</div>
              <div className="text-[11px] text-zinc-400 tabular-nums">Season {league.season} • {league.phase.replace('OFFSEASON_', '').replace('_', ' ')}</div>
            </div>
          </div>

          {/* Active Franchise Card */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-3 mb-6">
            <div className="flex items-center gap-2.5 mb-2">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs text-white" style={{ backgroundColor: userTeam.color }}>
                {userTeam.id}
              </div>
              <div className="min-w-0">
                <div className="font-semibold text-sm truncate">{userTeam.city} {userTeam.name}</div>
                <div className="text-xs text-zinc-400 tabular-nums">{userTeam.wins}-{userTeam.losses} • {userTeam.expectation}</div>
              </div>
            </div>
            <div className="flex items-center justify-between text-[11px] text-zinc-400 pt-2 border-t border-zinc-800">
              <span>Cap Space</span>
              <span className={`font-semibold tabular-nums ${userCapSpace < 0 ? 'text-rose-400' : 'text-emerald-400'}`}>${userCapSpace}M</span>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="space-y-1">
            {navItems.map(item => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    active ? 'bg-amber-500/15 text-amber-400 border border-amber-500/25' : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </div>
                  {item.badge && <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />}
                </button>
              );
            })}
          </nav>
        </div>

        <button
          onClick={() => setShowSettingsModal(true)}
          className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/60 transition-colors"
        >
          <Settings className="w-4 h-4" />
          Settings & JSON
        </button>
      </aside>

      {/* Mobile Top Header */}
      <header className="md:hidden flex items-center justify-between px-4 py-3 bg-zinc-900/90 border-b border-zinc-800 sticky top-0 z-30 backdrop-blur">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-md flex items-center justify-center font-bold text-[10px] text-white" style={{ backgroundColor: userTeam.color }}>
            {userTeam.id}
          </div>
          <div>
            <div className="font-bold text-sm leading-tight">{userTeam.city} {userTeam.name}</div>
            <div className="text-[11px] text-zinc-400 tabular-nums">{league.season} • {userTeam.wins}-{userTeam.losses} • Cap: ${userCapSpace}M</div>
          </div>
        </div>
        <button onClick={() => setShowSettingsModal(true)} className="p-2 rounded-lg bg-zinc-800 text-zinc-300">
          <Settings className="w-4 h-4" />
        </button>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 p-4 sm:p-6 pb-24 md:pb-8 max-w-6xl w-full mx-auto overflow-x-hidden">
        {/* ================================================================ */}
        {/* TAB 1: HUB / DASHBOARD                                           */}
        {/* ================================================================ */}
        {activeTab === 'hub' && (
          <div className="space-y-6">
            {/* Top Status Banner */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-4">
                <div className="text-xs text-zinc-400 mb-1">Season Record</div>
                <div className="text-2xl font-bold tabular-nums text-white">{userTeam.wins} - {userTeam.losses}</div>
                <div className="text-xs text-zinc-500 mt-1">
                  {userTeam.streak > 0 ? <span className="text-emerald-400">W{userTeam.streak} Streak</span> :
                   userTeam.streak < 0 ? <span className="text-rose-400">L{Math.abs(userTeam.streak)} Streak</span> : 'Season Start'}
                </div>
              </div>
              <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-4">
                <div className="text-xs text-zinc-400 mb-1">Team Rating</div>
                <div className="text-2xl font-bold tabular-nums text-amber-400">{getTeamStrength(userRoster).ovr} OVR</div>
                <div className="text-xs text-zinc-500 mt-1">Goal: {userTeam.expectation}</div>
              </div>
              <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-4">
                <div className="text-xs text-zinc-400 mb-1">Calendar</div>
                <div className="text-2xl font-bold tabular-nums text-white">
                  {league.phase === 'REGULAR_SEASON' ? `Day ${Math.min(82, league.day)} / 82` : league.phase.replace('OFFSEASON_', '')}
                </div>
                <div className="text-xs text-zinc-500 mt-1">
                  {league.phase === 'REGULAR_SEASON' && league.day <= 52 ? `Trade Deadline: Day 52` : 'Post-Deadline'}
                </div>
              </div>
              <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-4">
                <div className="text-xs text-zinc-400 mb-1">Job Security</div>
                <div className="text-2xl font-bold tabular-nums text-sky-400">{league.gm.jobSecurity}%</div>
                <div className="w-full bg-zinc-800 h-1.5 rounded-full mt-2 overflow-hidden">
                  <div className="bg-sky-400 h-full transition-all" style={{ width: `${league.gm.jobSecurity}%` }} />
                </div>
              </div>
            </div>

            {/* Simulation Controls Card */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
              {league.phase === 'REGULAR_SEASON' && (
                <>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
                    <div>
                      <h2 className="text-lg font-bold text-white flex items-center gap-2">
                        <Play className="w-4 h-4 text-amber-400" />
                        Simulation Center
                      </h2>
                      {nextUserGame && (
                        <p className="text-sm text-zinc-400 mt-0.5">
                          Next Matchup (Day {nextUserGame.day}):{' '}
                          <span className="text-zinc-200 font-medium">
                            {nextUserGame.homeId === userTeam.id ? `vs ${nextUserGame.awayId}` : `@ ${nextUserGame.homeId}`}
                          </span>
                        </p>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button onClick={() => simulateDays(league.day)} className="px-4 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-sm flex items-center gap-1.5 transition-colors">
                        <Play className="w-4 h-4 fill-current" /> Sim Next Game
                      </button>
                      <button onClick={() => simulateDays(league.day + 6)} className="px-3.5 py-2.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-100 font-medium text-sm flex items-center gap-1.5 transition-colors">
                        <FastForward className="w-4 h-4 text-sky-400" /> Sim Week
                      </button>
                      {league.day < 52 && (
                        <button onClick={() => simulateDays(52)} className="px-3.5 py-2.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-100 font-medium text-sm transition-colors">
                          To Deadline (G52)
                        </button>
                      )}
                      <button onClick={() => simulateDays(82)} className="px-3.5 py-2.5 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/30 text-emerald-300 font-medium text-sm flex items-center gap-1.5 transition-colors">
                        <SkipForward className="w-4 h-4" /> Sim to Playoffs
                      </button>
                    </div>
                  </div>
                </>
              )}

              {league.phase === 'PLAYOFFS' && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-amber-400 flex items-center gap-2">
                      <Trophy className="w-5 h-5" /> NBA Playoffs — Round {league.playoffs.round}
                    </h2>
                    <p className="text-sm text-zinc-400 mt-0.5">16-team best-of-7 bracket is live.</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button onClick={() => advancePlayoffs('game')} className="px-4 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-sm">
                      Sim Next Game
                    </button>
                    <button onClick={() => advancePlayoffs('round')} className="px-4 py-2.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white font-medium text-sm">
                      Sim Round
                    </button>
                    <button onClick={() => advancePlayoffs('all')} className="px-4 py-2.5 rounded-lg bg-emerald-600/20 border border-emerald-500/30 text-emerald-300 font-medium text-sm">
                      Sim Playoffs
                    </button>
                    <button onClick={() => { setStandingsView('playoffs'); setActiveTab('standings'); }} className="px-4 py-2.5 rounded-lg bg-sky-500/15 border border-sky-500/30 text-sky-300 font-medium text-sm">
                      View Bracket
                    </button>
                  </div>
                </div>
              )}

              {isOffseason && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-amber-400 flex items-center gap-2">
                      <Sparkles className="w-5 h-5" /> Offseason Active
                    </h2>
                    <p className="text-sm text-zinc-400 mt-0.5">Complete Awards, GM Review, Draft, and Free Agency to start next season.</p>
                  </div>
                  <button onClick={() => setActiveTab('offseason')} className="px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-sm flex items-center gap-2">
                    Go to Offseason Center <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Recent Results & Team Leaders */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-5">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-400 mb-3">Recent Results (Click for Box Score)</h3>
                {recentUserGames.length === 0 ? (
                  <p className="text-sm text-zinc-500 py-6 text-center">No games played yet. Hit Sim Next Game above!</p>
                ) : (
                  <div className="space-y-2">
                    {recentUserGames.map(g => {
                      const isHome = g.homeId === userTeam.id;
                      const uScore = isHome ? g.homeScore : g.awayScore;
                      const oScore = isHome ? g.awayScore : g.homeScore;
                      const oppId = isHome ? g.awayId : g.homeId;
                      const won = uScore > oScore;
                      return (
                        <button
                          key={g.id}
                          onClick={() => g.boxScore && setSelectedBoxScore(g)}
                          className="w-full flex items-center justify-between p-3 rounded-xl bg-zinc-950/60 hover:bg-zinc-800/80 border border-zinc-800/80 transition-colors text-sm"
                        >
                          <div className="flex items-center gap-3">
                            <span className={`w-6 h-6 rounded flex items-center justify-center text-xs font-bold ${won ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
                              {won ? 'W' : 'L'}
                            </span>
                            <span className="text-zinc-400 text-xs tabular-nums">G{g.day}</span>
                            <span className="font-medium text-zinc-200">{isHome ? 'vs' : '@'} {oppId}</span>
                          </div>
                          <div className="font-bold tabular-nums text-white">{uScore} - {oScore}</div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-5">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-400 mb-3">Team Stat Leaders</h3>
                <div className="space-y-2.5">
                  {[...userRoster].sort((a, b) => (b.stats.pts / Math.max(1, b.stats.gp)) - (a.stats.pts / Math.max(1, a.stats.gp))).slice(0, 5).map(p => {
                    const gp = Math.max(1, p.stats.gp);
                    return (
                      <div key={p.id} className="flex items-center justify-between p-2.5 rounded-xl bg-zinc-950/60 border border-zinc-800/60">
                        <div className="flex items-center gap-3">
                          <span className={`px-2 py-0.5 rounded text-xs font-bold border tabular-nums ${getOvrBadgeColor(p.ovr)}`}>{p.ovr}</span>
                          <div>
                            <div className="font-medium text-sm text-zinc-100">{p.name}</div>
                            <div className="text-xs text-zinc-500">{p.pos} • Age {p.age} • {p.minutes}m</div>
                          </div>
                        </div>
                        <div className="text-right tabular-nums">
                          <div className="text-sm font-bold text-white">{(p.stats.pts / gp).toFixed(1)} <span className="text-xs font-normal text-zinc-500">PPG</span></div>
                          <div className="text-xs text-zinc-400">{(p.stats.reb / gp).toFixed(1)} REB • {(p.stats.ast / gp).toFixed(1)} AST</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* TAB 2: ROSTER & ROTATION                                         */}
        {/* ================================================================ */}
        {activeTab === 'roster' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-zinc-900 border border-zinc-800 rounded-2xl p-4">
              <div>
                <h2 className="text-lg font-bold text-white">{userTeam.city} {userTeam.name} Roster</h2>
                <div className="text-xs text-zinc-400 mt-0.5 flex flex-wrap gap-3 tabular-nums">
                  <span>Payroll: <strong className="text-zinc-200">${userCapUsed}M / ${SALARY_CAP}M</strong></span>
                  <span>Rotation Minutes: <strong className={userTotalMins === 240 ? 'text-emerald-400' : 'text-amber-400'}>{userTotalMins} / 240</strong></span>
                </div>
              </div>
              <button
                onClick={handleAutoBalanceUser}
                className="px-4 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-sm font-medium text-zinc-100 flex items-center gap-2 self-start"
              >
                <Sliders className="w-4 h-4 text-amber-400" /> Auto-Balance 240m
              </button>
            </div>

            <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-zinc-800 text-xs uppercase text-zinc-400 bg-zinc-950/50">
                      <th className="p-3">Player</th>
                      <th className="p-3">OVR/POT</th>
                      <th className="p-3">OFF/DEF</th>
                      <th className="p-3">Contract</th>
                      <th className="p-3">Stats (P/R/A)</th>
                      <th className="p-3 min-w-[140px]">Minutes</th>
                      <th className="p-3">Usage</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/60">
                    {[...userRoster].sort((a, b) => b.ovr - a.ovr).map(p => {
                      const { off, def } = calcOffDef(p);
                      const offG = getLetterGrade(off);
                      const defG = getLetterGrade(def);
                      const gp = Math.max(1, p.stats.gp);
                      return (
                        <tr key={p.id} className="hover:bg-zinc-800/30 transition-colors">
                          <td className="p-3">
                            <div className="font-semibold text-zinc-100">{p.name}</div>
                            <div className="text-xs text-zinc-500">{p.pos} • Age {p.age}</div>
                          </td>
                          <td className="p-3 tabular-nums">
                            <span className={`px-2 py-0.5 rounded text-xs font-bold border ${getOvrBadgeColor(p.ovr)}`}>{p.ovr}</span>
                            <span className="text-xs text-zinc-400 ml-1.5">/ {p.pot}</span>
                          </td>
                          <td className="p-3">
                            <div className="flex gap-1">
                              <span className={`px-1.5 py-0.5 rounded text-[11px] font-bold border ${offG.color}`}>{offG.grade}</span>
                              <span className={`px-1.5 py-0.5 rounded text-[11px] font-bold border ${defG.color}`}>{defG.grade}</span>
                            </div>
                          </td>
                          <td className="p-3 tabular-nums text-xs">
                            <div className="text-zinc-200 font-medium">${p.salary}M</div>
                            <div className="text-zinc-500">{p.years} yr{p.years !== 1 ? 's' : ''}</div>
                          </td>
                          <td className="p-3 tabular-nums text-xs text-zinc-300">
                            {p.stats.gp > 0 ? `${(p.stats.pts / gp).toFixed(1)} / ${(p.stats.reb / gp).toFixed(1)} / ${(p.stats.ast / gp).toFixed(1)}` : '—'}
                          </td>
                          <td className="p-3">
                            <div className="flex items-center gap-2">
                              <input
                                type="range"
                                min="0"
                                max="42"
                                value={p.minutes}
                                onChange={(e) => updatePlayerRotation(p.id, 'minutes', Number(e.target.value))}
                                className="w-20 accent-amber-400 cursor-pointer"
                              />
                              <span className="text-xs font-bold tabular-nums w-7 text-right">{p.minutes}m</span>
                            </div>
                          </td>
                          <td className="p-3">
                            <div className="inline-flex rounded-lg bg-zinc-950 p-0.5 border border-zinc-800">
                              {['Low', 'Normal', 'High'].map(u => (
                                <button
                                  key={u}
                                  onClick={() => updatePlayerRotation(p.id, 'usage', u)}
                                  className={`px-2 py-1 rounded-md text-[11px] font-medium transition-colors ${
                                    p.usage === u ? 'bg-amber-500/20 text-amber-300' : 'text-zinc-500 hover:text-zinc-300'
                                  }`}
                                >
                                  {u[0]}
                                </button>
                              ))}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* TAB 3: STANDINGS, PLAYOFFS & LEAGUE LEADERS                      */}
        {/* ================================================================ */}
        {activeTab === 'standings' && (
          <div className="space-y-5">
            <div className="flex gap-2 bg-zinc-900 p-1 rounded-xl border border-zinc-800 w-fit">
              {[
                { id: 'standings', label: 'Standings' },
                { id: 'playoffs', label: 'Playoff Bracket' },
                { id: 'leaders', label: 'League Leaders' }
              ].map(t => (
                <button
                  key={t.id}
                  onClick={() => setStandingsView(t.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    standingsView === t.id ? 'bg-amber-500 text-zinc-950 font-semibold' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {standingsView === 'standings' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {['East', 'West'].map(conf => (
                  <div key={conf} className="bg-zinc-900/80 border border-zinc-800 rounded-2xl overflow-hidden">
                    <div className="px-4 py-3 border-b border-zinc-800 bg-zinc-950/50 font-bold text-sm text-zinc-200">
                      {conf}ern Conference
                    </div>
                    <table className="w-full text-sm text-left">
                      <thead>
                        <tr className="text-xs text-zinc-500 border-b border-zinc-800/80">
                          <th className="p-2.5 w-8">#</th>
                          <th className="p-2.5">Team</th>
                          <th className="p-2.5 text-right">W</th>
                          <th className="p-2.5 text-right">L</th>
                          <th className="p-2.5 text-right">PCT</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-800/40">
                        {standings[conf].map((t, idx) => {
                          const pct = t.wins + t.losses > 0 ? (t.wins / (t.wins + t.losses)).toFixed(3).replace(/^0/, '') : '.000';
                          const isUser = t.id === userTeam.id;
                          return (
                            <tr key={t.id} className={`${isUser ? 'bg-amber-500/10' : ''} ${idx === 7 ? 'border-b-2 border-b-amber-500/40' : ''}`}>
                              <td className="p-2.5 text-xs text-zinc-500 tabular-nums">{idx + 1}</td>
                              <td className="p-2.5 font-medium flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: t.color }} />
                                <span className={isUser ? 'text-amber-300 font-bold' : 'text-zinc-200'}>{t.city} {t.name}</span>
                              </td>
                              <td className="p-2.5 text-right tabular-nums font-semibold">{t.wins}</td>
                              <td className="p-2.5 text-right tabular-nums text-zinc-400">{t.losses}</td>
                              <td className="p-2.5 text-right tabular-nums text-zinc-400">{pct}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                ))}
              </div>
            )}

            {standingsView === 'playoffs' && (
              <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-5">
                {!league.playoffs ? (
                  <div className="text-center py-12 text-zinc-400">
                    <Trophy className="w-10 h-10 mx-auto mb-3 text-zinc-600" />
                    <p>Finish the 82-game regular season to unlock the 16-team Playoff Bracket.</p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <h3 className="font-bold text-lg text-white">Season {league.season} Playoff Bracket</h3>
                        {league.playoffs.round > 1 && (
                          <button
                            onClick={() => setShowCompletedRounds(prev => !prev)}
                            className="px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-300 text-xs font-medium transition-colors"
                          >
                            {showCompletedRounds ? 'Hide Completed Rounds' : 'Show Completed Rounds'}
                          </button>
                        )}
                      </div>
                      {league.phase === 'PLAYOFFS' && (
                        <div className="flex gap-2">
                          <button onClick={() => advancePlayoffs('game')} className="px-3 py-1.5 rounded-lg bg-amber-500 text-zinc-950 font-semibold text-xs">Sim Game</button>
                          <button onClick={() => advancePlayoffs('round')} className="px-3 py-1.5 rounded-lg bg-zinc-800 text-white text-xs">Sim Round</button>
                          <button onClick={() => advancePlayoffs('all')} className="px-3 py-1.5 rounded-lg bg-emerald-600/20 border border-emerald-500/30 text-emerald-300 text-xs">Sim All</button>
                        </div>
                      )}
                    </div>
                    {[4, 3, 2, 1].map(r => {
                      if (!showCompletedRounds && r < league.playoffs.round) return null;
                      const rSeries = league.playoffs.series.filter(s => s.round === r);
                      if (rSeries.length === 0) return null;
                      const rTitle = r === 1 ? 'First Round' : r === 2 ? 'Conference Semifinals' : r === 3 ? 'Conference Finals' : 'NBA Finals';
                      return (
                        <div key={r}>
                          <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2.5">{rTitle}</h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                            {rSeries.map(s => {
                              const isUserHigh = s.highId === userTeam.id;
                              const isUserLow = s.lowId === userTeam.id;
                              const hasUser = isUserHigh || isUserLow;
                              return (
                                <div
                                  key={s.id}
                                  className={`bg-zinc-950 rounded-xl p-3 text-sm transition-colors ${
                                    hasUser
                                      ? 'border border-amber-500/60 ring-1 ring-amber-500/25 shadow-lg shadow-amber-500/5'
                                      : 'border border-zinc-800'
                                  }`}
                                >
                                  <div
                                    className={`flex justify-between items-center py-1.5 px-2 -mx-2 rounded-lg ${
                                      isUserHigh
                                        ? 'bg-amber-500/15 text-amber-300 font-bold'
                                        : s.winnerId === s.highId
                                        ? 'text-emerald-400 font-bold'
                                        : 'text-zinc-300'
                                    }`}
                                  >
                                    <span className="flex items-center gap-1.5">
                                      <span>({s.seedH}) {s.highId}</span>
                                      {isUserHigh && (
                                        <span className="px-1.5 py-0.5 text-[10px] font-bold uppercase rounded bg-amber-500/25 text-amber-300 border border-amber-500/40">
                                          YOU
                                        </span>
                                      )}
                                    </span>
                                    <span className="tabular-nums font-bold">{s.highWins}</span>
                                  </div>
                                  <div
                                    className={`flex justify-between items-center py-1.5 px-2 -mx-2 mt-0.5 rounded-lg border-t border-zinc-800/60 ${
                                      isUserLow
                                        ? 'bg-amber-500/15 text-amber-300 font-bold border-t-transparent'
                                        : s.winnerId === s.lowId
                                        ? 'text-emerald-400 font-bold'
                                        : 'text-zinc-300'
                                    }`}
                                  >
                                    <span className="flex items-center gap-1.5">
                                      <span>({s.seedL}) {s.lowId}</span>
                                      {isUserLow && (
                                        <span className="px-1.5 py-0.5 text-[10px] font-bold uppercase rounded bg-amber-500/25 text-amber-300 border border-amber-500/40">
                                          YOU
                                        </span>
                                      )}
                                    </span>
                                    <span className="tabular-nums font-bold">{s.lowWins}</span>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {standingsView === 'leaders' && (
              <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-5">
                <div className="flex gap-2 mb-4">
                  {[
                    { id: 'pts', label: 'PPG' },
                    { id: 'reb', label: 'RPG' },
                    { id: 'ast', label: 'APG' },
                    { id: 'mvp', label: 'MVP Race' }
                  ].map(s => (
                    <button
                      key={s.id}
                      onClick={() => setLeaderStat(s.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${leaderStat === s.id ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40' : 'bg-zinc-800 text-zinc-400'}`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
                <div className="space-y-2">
                  {[...league.players]
                    .filter(p => p.teamId && p.stats.gp > 0)
                    .sort((a, b) => {
                      if (leaderStat === 'mvp') {
                        const score = p => (p.stats.pts + p.stats.reb * 0.7 + p.stats.ast * 0.9) / p.stats.gp;
                        return score(b) - score(a);
                      }
                      return (b.stats[leaderStat] / b.stats.gp) - (a.stats[leaderStat] / a.stats.gp);
                    })
                    .slice(0, 15)
                    .map((p, idx) => (
                      <div key={p.id} className="flex items-center justify-between p-3 rounded-xl bg-zinc-950/60 border border-zinc-800/60 text-sm">
                        <div className="flex items-center gap-3">
                          <span className="w-6 text-zinc-500 font-bold tabular-nums">#{idx + 1}</span>
                          <div>
                            <div className="font-semibold text-zinc-100">{p.name} <span className="text-xs text-zinc-500 font-normal">({p.teamId})</span></div>
                            <div className="text-xs text-zinc-500">{p.pos} • {p.ovr} OVR</div>
                          </div>
                        </div>
                        <div className="text-right tabular-nums flex items-center gap-3">
                          <span className={leaderStat === 'pts' || leaderStat === 'mvp' ? 'font-bold text-amber-400' : 'text-xs text-zinc-400'}>
                            {(p.stats.pts / p.stats.gp).toFixed(1)} PPG
                          </span>
                          <span className={leaderStat === 'reb' ? 'font-bold text-amber-400' : 'text-xs text-zinc-400'}>
                            {(p.stats.reb / p.stats.gp).toFixed(1)} RPG
                          </span>
                          <span className={leaderStat === 'ast' ? 'font-bold text-amber-400' : 'text-xs text-zinc-400'}>
                            {(p.stats.ast / p.stats.gp).toFixed(1)} APG
                          </span>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================================================================ */}
        {/* TAB 4: TRADE MACHINE                                             */}
        {/* ================================================================ */}
        {activeTab === 'trade' && (
          <div className="space-y-5">
            {league.phase === 'REGULAR_SEASON' && league.day > 52 ? (
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 text-center">
                <AlertTriangle className="w-10 h-10 text-amber-400 mx-auto mb-3" />
                <h2 className="text-lg font-bold text-white">Trade Deadline Has Passed</h2>
                <p className="text-sm text-zinc-400 mt-1">Trades reopen during the offseason or next regular season.</p>
              </div>
            ) : (
              <>
                <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-zinc-300">Trade Partner:</span>
                    <select
                      value={tradePartnerId}
                      onChange={(e) => {
                        setTradePartnerId(e.target.value);
                        setCpuTradePlayers([]);
                        setCpuTradePicks([]);
                      }}
                      className="bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                    >
                      <option value="">Select a Franchise...</option>
                      {league.teams.filter(t => t.id !== userTeam.id).map(t => (
                        <option key={t.id} value={t.id}>{t.city} {t.name} ({t.wins}-{t.losses})</option>
                      ))}
                    </select>
                  </div>

                  {tradeEvaluation && (
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="text-xs text-zinc-400">CPU Trade Interest</div>
                        <div className={`text-lg font-bold tabular-nums ${tradeEvaluation.interest >= 95 ? 'text-emerald-400' : tradeEvaluation.interest >= 70 ? 'text-amber-400' : 'text-rose-400'}`}>
                          {tradeEvaluation.interest}%
                        </div>
                      </div>
                      <button
                        onClick={executeTrade}
                        disabled={!tradeEvaluation.hasAssets || !tradeEvaluation.capLegal || tradeEvaluation.interest < 95}
                        className="px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:bg-zinc-800 disabled:text-zinc-500 text-zinc-950 font-semibold text-sm transition-colors"
                      >
                        Submit Trade
                      </button>
                    </div>
                  )}
                </div>

                {tradePartnerId && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    {/* User Assets */}
                    <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-4">
                      <div className="flex justify-between items-center mb-3 pb-2 border-b border-zinc-800">
                        <h3 className="font-bold text-sm text-white">{userTeam.city} Sends</h3>
                        <span className={`text-xs tabular-nums ${tradeEvaluation?.newUserCap > SALARY_CAP ? 'text-rose-400 font-bold' : 'text-zinc-400'}`}>
                          Post-Trade Cap: ${tradeEvaluation?.newUserCap}M / ${SALARY_CAP}M
                        </span>
                      </div>
                      <div className="space-y-1.5 max-h-72 overflow-y-auto pr-1 mb-3">
                        {userRoster.map(p => {
                          const sel = userTradePlayers.includes(p.id);
                          return (
                            <button
                              key={p.id}
                              onClick={() => setUserTradePlayers(prev => sel ? prev.filter(id => id !== p.id) : [...prev, p.id])}
                              className={`w-full flex items-center justify-between p-2.5 rounded-lg border text-left text-xs transition-colors ${
                                sel ? 'bg-amber-500/15 border-amber-500/50 text-white' : 'bg-zinc-950/60 border-zinc-800/80 text-zinc-300 hover:bg-zinc-800/50'
                              }`}
                            >
                              <span><strong>{p.name}</strong> ({p.pos}, {p.age}y)</span>
                              <span className="tabular-nums">{p.ovr} OVR • ${p.salary}M</span>
                            </button>
                          );
                        })}
                      </div>
                      <div className="text-xs font-semibold text-zinc-400 mb-1.5">Draft Picks</div>
                      <div className="flex flex-wrap gap-1.5">
                        {league.draftPicks.filter(pk => pk.ownerTeamId === userTeam.id).map(pk => {
                          const sel = userTradePicks.includes(pk.id);
                          return (
                            <button
                              key={pk.id}
                              onClick={() => setUserTradePicks(prev => sel ? prev.filter(id => id !== pk.id) : [...prev, pk.id])}
                              className={`px-2.5 py-1 rounded-md text-xs border ${sel ? 'bg-amber-500/20 border-amber-500 text-amber-300' : 'bg-zinc-950 border-zinc-800 text-zinc-400'}`}
                            >
                              {pk.year} R{pk.round} ({pk.originalTeamId})
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* CPU Assets */}
                    <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-4">
                      <div className="flex justify-between items-center mb-3 pb-2 border-b border-zinc-800">
                        <h3 className="font-bold text-sm text-white">{tradePartnerId} Sends</h3>
                        <span className={`text-xs tabular-nums ${tradeEvaluation?.newCpuCap > SALARY_CAP ? 'text-rose-400 font-bold' : 'text-zinc-400'}`}>
                          Post-Trade Cap: ${tradeEvaluation?.newCpuCap}M / ${SALARY_CAP}M
                        </span>
                      </div>
                      <div className="space-y-1.5 max-h-72 overflow-y-auto pr-1 mb-3">
                        {league.players.filter(p => p.teamId === tradePartnerId).map(p => {
                          const sel = cpuTradePlayers.includes(p.id);
                          return (
                            <button
                              key={p.id}
                              onClick={() => setCpuTradePlayers(prev => sel ? prev.filter(id => id !== p.id) : [...prev, p.id])}
                              className={`w-full flex items-center justify-between p-2.5 rounded-lg border text-left text-xs transition-colors ${
                                sel ? 'bg-sky-500/15 border-sky-500/50 text-white' : 'bg-zinc-950/60 border-zinc-800/80 text-zinc-300 hover:bg-zinc-800/50'
                              }`}
                            >
                              <span><strong>{p.name}</strong> ({p.pos}, {p.age}y)</span>
                              <span className="tabular-nums">{p.ovr} OVR • ${p.salary}M</span>
                            </button>
                          );
                        })}
                      </div>
                      <div className="text-xs font-semibold text-zinc-400 mb-1.5">Draft Picks</div>
                      <div className="flex flex-wrap gap-1.5">
                        {league.draftPicks.filter(pk => pk.ownerTeamId === tradePartnerId).map(pk => {
                          const sel = cpuTradePicks.includes(pk.id);
                          return (
                            <button
                              key={pk.id}
                              onClick={() => setCpuTradePicks(prev => sel ? prev.filter(id => id !== pk.id) : [...prev, pk.id])}
                              className={`px-2.5 py-1 rounded-md text-xs border ${sel ? 'bg-sky-500/20 border-sky-500 text-sky-300' : 'bg-zinc-950 border-zinc-800 text-zinc-400'}`}
                            >
                              {pk.year} R{pk.round} ({pk.originalTeamId})
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {/* ================================================================ */}
        {/* TAB 5: OFFSEASON CENTER (5-PHASE STEP-BY-STEP LOOP)              */}
        {/* ================================================================ */}
        {activeTab === 'offseason' && (
          <div className="space-y-5">
            {!isOffseason ? (
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-10 text-center">
                <Sparkles className="w-10 h-10 text-zinc-600 mx-auto mb-3" />
                <h2 className="text-lg font-bold text-white">Offseason Not Active</h2>
                <p className="text-sm text-zinc-400 mt-1">Complete the Regular Season and Playoffs to enter the 5-phase Offseason.</p>
              </div>
            ) : (
              <>
                {/* Offseason Stepper */}
                <div className="flex items-center gap-2 overflow-x-auto pb-2 text-xs font-semibold">
                  {[
                    { p: 'OFFSEASON_AWARDS', l: '1. Awards' },
                    { p: 'OFFSEASON_GM_REVIEW', l: '2. GM Review' },
                    { p: 'OFFSEASON_PROGRESSION', l: '3. Progression' },
                    { p: 'OFFSEASON_DRAFT', l: '4. Rookie Draft' },
                    { p: 'OFFSEASON_FREE_AGENCY', l: '5. Free Agency' }
                  ].map(step => (
                    <div
                      key={step.p}
                      className={`px-3 py-1.5 rounded-full whitespace-nowrap border ${
                        league.phase === step.p ? 'bg-amber-500/20 border-amber-500 text-amber-300' : 'bg-zinc-900 border-zinc-800 text-zinc-500'
                      }`}
                    >
                      {step.l}
                    </div>
                  ))}
                </div>

                {/* PHASE 1: AWARDS */}
                {league.phase === 'OFFSEASON_AWARDS' && league.offseason.awards && (
                  <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <h2 className="text-xl font-bold text-white flex items-center gap-2">
                          <Award className="w-6 h-6 text-amber-400" /> {league.season} Season Awards
                        </h2>
                        <p className="text-sm text-zinc-400">
                          Champion: <strong className="text-emerald-400">{league.offseason.awards.champion.city} {league.offseason.awards.champion.name}</strong>
                        </p>
                      </div>
                      <button onClick={proceedToGmReview} className="px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-sm">
                        Continue to GM Review →
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-zinc-950 border border-amber-500/30 rounded-xl p-4">
                        <div className="text-xs uppercase text-amber-400 font-bold mb-1">Most Valuable Player</div>
                        <div className="text-lg font-bold text-white">{league.offseason.awards.mvp?.name}</div>
                        <div className="text-xs text-zinc-400">{league.offseason.awards.mvp?.teamId} • {league.offseason.awards.mvp?.ovr} OVR</div>
                      </div>
                      <div className="bg-zinc-950 border border-emerald-500/30 rounded-xl p-4">
                        <div className="text-xs uppercase text-emerald-400 font-bold mb-1">Finals MVP</div>
                        <div className="text-lg font-bold text-white">{league.offseason.awards.fmvp?.name}</div>
                        <div className="text-xs text-zinc-400">{league.offseason.awards.fmvp?.teamId} • Champion</div>
                      </div>
                      <div className="bg-zinc-950 border border-sky-500/30 rounded-xl p-4">
                        <div className="text-xs uppercase text-sky-400 font-bold mb-1">Defensive Player of the Year</div>
                        <div className="text-lg font-bold text-white">{league.offseason.awards.dpoy?.name}</div>
                        <div className="text-xs text-zinc-400">{league.offseason.awards.dpoy?.teamId} • {league.offseason.awards.dpoy?.ovr} OVR</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {[
                        { title: 'All-NBA 1st Team', list: league.offseason.awards.allNba1 },
                        { title: 'All-NBA 2nd Team', list: league.offseason.awards.allNba2 },
                        { title: 'All-NBA 3rd Team', list: league.offseason.awards.allNba3 }
                      ].map(grp => (
                        <div key={grp.title} className="bg-zinc-950/60 border border-zinc-800 rounded-xl p-4">
                          <div className="text-xs font-bold uppercase text-zinc-400 mb-2">{grp.title}</div>
                          <div className="space-y-1.5">
                            {grp.list.map(p => (
                              <div key={p.id} className="text-sm flex justify-between">
                                <span className="text-zinc-200">{p.name}</span>
                                <span className="text-xs text-zinc-500">{p.teamId}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* PHASE 2: GM CAREER REVIEW */}
                {league.phase === 'OFFSEASON_GM_REVIEW' && league.offseason.gmReview && (
                  <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-5">
                    <div className="flex items-center justify-between">
                      <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <Briefcase className="w-5 h-5 text-sky-400" /> Ownership Review
                      </h2>
                      {!league.gm.fired && (
                        <button onClick={proceedToProgression} className="px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-sm">
                          Continue to Player Progression →
                        </button>
                      )}
                    </div>

                    <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-5">
                      <div className="text-sm text-zinc-400 mb-1">Season Result: <strong className="text-white">{league.offseason.gmReview.wins}-{league.offseason.gmReview.losses}</strong></div>
                      <p className="text-base text-zinc-100 font-medium mb-3">{league.offseason.gmReview.verdict}</p>
                      <div className="text-sm">
                        Job Security: <strong className="text-sky-400 tabular-nums">{league.gm.jobSecurity}%</strong>{' '}
                        <span className={league.offseason.gmReview.delta >= 0 ? 'text-emerald-400' : 'text-rose-400'}>
                          ({league.offseason.gmReview.delta >= 0 ? '+' : ''}{league.offseason.gmReview.delta}%)
                        </span>
                      </div>
                    </div>

                    {league.gm.fired && (
                      <div className="bg-rose-950/30 border border-rose-500/40 rounded-xl p-5 space-y-4">
                        <div className="text-rose-300 font-bold text-lg">You Have Been Fired!</div>
                        <p className="text-sm text-zinc-300">Select a new franchise offer below to continue your GM career:</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {league.gm.jobOffers.map(tId => {
                            const t = league.teams.find(x => x.id === tId);
                            return (
                              <button
                                key={tId}
                                onClick={() => acceptJobOffer(tId)}
                                className="p-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-left flex items-center justify-between"
                              >
                                <div>
                                  <div className="font-bold text-white">{t.city} {t.name}</div>
                                  <div className="text-xs text-zinc-400">Last Season: {t.wins}-{t.losses}</div>
                                </div>
                                <span className="text-xs font-semibold text-amber-400">Accept Job →</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* PHASE 3: PROGRESSION & RETIREMENTS */}
                {league.phase === 'OFFSEASON_PROGRESSION' && (
                  <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-xl font-bold text-white">Player Progression & Retirements</h2>
                        <p className="text-sm text-zinc-400">Young stars developed, veterans aged, and expiring contracts hit Free Agency.</p>
                      </div>
                      <button onClick={proceedToDraft} className="px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-sm">
                        Enter Rookie Draft →
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-zinc-950/60 border border-zinc-800 rounded-xl p-4">
                        <h3 className="text-xs font-bold uppercase text-zinc-400 mb-3">Your Roster Changes</h3>
                        <div className="space-y-2 max-h-64 overflow-y-auto">
                          {league.offseason.progressionLog.map((item, idx) => (
                            <div key={idx} className="flex items-center justify-between text-sm p-2 rounded-lg bg-zinc-900/60">
                              <span>{item.name} <span className="text-xs text-zinc-500">({item.pos})</span></span>
                              <div className="flex items-center gap-2 tabular-nums">
                                <span className="text-zinc-400">{item.oldOvr} → <strong>{item.newOvr}</strong></span>
                                <span className={`text-xs font-bold ${item.delta > 0 ? 'text-emerald-400' : item.delta < 0 ? 'text-rose-400' : 'text-zinc-500'}`}>
                                  {item.delta > 0 ? `+${item.delta}` : item.delta}
                                </span>
                                {item.becameFA && <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300">FA</span>}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="bg-zinc-950/60 border border-zinc-800 rounded-xl p-4">
                        <h3 className="text-xs font-bold uppercase text-zinc-400 mb-3">League Retirements ({league.offseason.retirements.length})</h3>
                        <div className="space-y-2 max-h-64 overflow-y-auto">
                          {league.offseason.retirements.length === 0 ? (
                            <p className="text-xs text-zinc-500">No notable retirements this year.</p>
                          ) : league.offseason.retirements.map((r, idx) => (
                            <div key={idx} className="flex justify-between text-sm p-2 rounded-lg bg-zinc-900/60">
                              <span>{r.name} ({r.pos})</span>
                              <span className="text-xs text-zinc-400">Age {r.age} • {r.ovr} OVR</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* PHASE 4: ROOKIE DRAFT */}
                {league.phase === 'OFFSEASON_DRAFT' && (
                  <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <h2 className="text-xl font-bold text-white">2-Round Rookie Draft</h2>
                        {league.offseason.currentPickIdx < league.offseason.draftOrder.length ? (
                          <p className="text-sm text-zinc-400">
                            On the Clock: <strong className="text-amber-400">Pick #{league.offseason.currentPickIdx + 1} ({league.offseason.draftOrder[league.offseason.currentPickIdx].ownerTeamId})</strong>
                          </p>
                        ) : (
                          <p className="text-sm text-emerald-400 font-medium">Draft Complete!</p>
                        )}
                      </div>
                      <div className="flex gap-2">
                        {league.offseason.currentPickIdx < league.offseason.draftOrder.length ? (
                          <>
                            <button onClick={() => simDraft(true)} className="px-4 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white text-sm font-medium">
                              Sim to My Pick
                            </button>
                            <button onClick={() => simDraft(false)} className="px-4 py-2 rounded-lg bg-sky-500/20 border border-sky-500/40 text-sky-300 text-sm font-medium">
                              Sim Rest of Draft
                            </button>
                          </>
                        ) : (
                          <button onClick={proceedToFreeAgency} className="px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-sm">
                            Proceed to Free Agency →
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="overflow-x-auto max-h-96 overflow-y-auto border border-zinc-800 rounded-xl">
                      <table className="w-full text-sm text-left">
                        <thead className="bg-zinc-950 text-xs uppercase text-zinc-400 sticky top-0">
                          <tr>
                            <th className="p-3">Prospect</th>
                            <th className="p-3">Pos / Age</th>
                            <th className="p-3">OVR</th>
                            <th className="p-3">POT</th>
                            <th className="p-3 text-right">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-800/60">
                          {league.offseason.draftClass.slice(0, 30).map(p => {
                            const isUserPick = league.offseason.currentPickIdx < league.offseason.draftOrder.length &&
                              league.offseason.draftOrder[league.offseason.currentPickIdx].ownerTeamId === userTeam.id;
                            return (
                              <tr key={p.id} className="hover:bg-zinc-800/30">
                                <td className="p-3 font-medium text-zinc-100">{p.name}</td>
                                <td className="p-3 text-zinc-400">{p.pos} • {p.age}y</td>
                                <td className="p-3"><span className={`px-2 py-0.5 rounded text-xs font-bold border ${getOvrBadgeColor(p.ovr)}`}>{p.ovr}</span></td>
                                <td className="p-3 text-emerald-400 font-semibold tabular-nums">{p.pot}</td>
                                <td className="p-3 text-right">
                                  <button
                                    disabled={!isUserPick}
                                    onClick={() => makeDraftPick(p.id)}
                                    className="px-3 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:bg-zinc-800 disabled:text-zinc-600 text-zinc-950 font-semibold text-xs"
                                  >
                                    Draft
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* PHASE 5: RECRUITING-STYLE FREE AGENCY */}
                {league.phase === 'OFFSEASON_FREE_AGENCY' && (
                  <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <h2 className="text-xl font-bold text-white">Free Agency — Day {league.offseason.faDay} of 4</h2>
                        <p className="text-sm text-zinc-400 tabular-nums">
                          Cap Space Available: <strong className="text-emerald-400">${userCapSpace}M</strong> • Roster: {userRoster.length} players
                        </p>
                      </div>
                      <button onClick={advanceFaDay} className="px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-sm">
                        {league.offseason.faDay < 4 ? `Advance to Day ${league.offseason.faDay + 1} →` : `Finish FA & Start Season ${league.season + 1} →`}
                      </button>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                      <div className="lg:col-span-2 overflow-x-auto max-h-96 overflow-y-auto border border-zinc-800 rounded-xl">
                        <table className="w-full text-sm text-left">
                          <thead className="bg-zinc-950 text-xs uppercase text-zinc-400 sticky top-0">
                            <tr>
                              <th className="p-3">Free Agent</th>
                              <th className="p-3">OVR/POT</th>
                              <th className="p-3">Asking</th>
                              <th className="p-3 text-right">Offer</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-zinc-800/60">
                            {league.players.filter(p => p.teamId === null).sort((a, b) => b.ovr - a.ovr).slice(0, 35).map(p => {
                              const asking = calcDesiredSalary(p);
                              const activeOffer = league.offseason.faOffers[p.id];
                              return (
                                <tr key={p.id} className="hover:bg-zinc-800/30">
                                  <td className="p-3">
                                    <div className="font-medium text-zinc-100">{p.name}</div>
                                    <div className="text-xs text-zinc-500">{p.pos} • Age {p.age}</div>
                                  </td>
                                  <td className="p-3 tabular-nums">
                                    <span className={`px-2 py-0.5 rounded text-xs font-bold border ${getOvrBadgeColor(p.ovr)}`}>{p.ovr}</span>
                                    <span className="text-xs text-zinc-500 ml-1">/{p.pot}</span>
                                  </td>
                                  <td className="p-3 tabular-nums text-zinc-300">${asking}M/yr</td>
                                  <td className="p-3 text-right">
                                    {activeOffer ? (
                                      <span className="text-xs font-semibold text-emerald-400">Offered {activeOffer.years}y/${activeOffer.salary}M</span>
                                    ) : (
                                      <button
                                        onClick={() => {
                                          setFaOfferTarget(p);
                                          setFaOfferSalary(Math.min(asking, Math.max(1.5, userCapSpace)));
                                          setFaOfferYears(2);
                                        }}
                                        className="px-3 py-1 rounded-lg bg-zinc-800 hover:bg-amber-500 hover:text-zinc-950 text-xs font-semibold transition-colors"
                                      >
                                        Pitch Offer
                                      </button>
                                    )}
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>

                      <div className="bg-zinc-950/60 border border-zinc-800 rounded-xl p-4">
                        <h3 className="text-xs font-bold uppercase text-zinc-400 mb-2">Signing Wire</h3>
                        <div className="space-y-2 max-h-80 overflow-y-auto text-xs text-zinc-300">
                          {league.offseason.faLog.length === 0 ? (
                            <p className="text-zinc-500">Pitch offers and advance the day to see signings.</p>
                          ) : league.offseason.faLog.map((line, i) => (
                            <div key={i} className="p-2 rounded bg-zinc-900/70 border border-zinc-800/60">{line}</div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {/* ================================================================ */}
        {/* TAB 6: HISTORY, GM CAREER & HALL OF FAME                         */}
        {/* ================================================================ */}
        {activeTab === 'history' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                <div className="text-xs text-zinc-400">Career Record</div>
                <div className="text-2xl font-bold tabular-nums text-white">{league.gm.wins}-{league.gm.losses}</div>
              </div>
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                <div className="text-xs text-zinc-400">Championships</div>
                <div className="text-2xl font-bold tabular-nums text-amber-400">{league.gm.titles}</div>
              </div>
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                <div className="text-xs text-zinc-400">Playoff Berths</div>
                <div className="text-2xl font-bold tabular-nums text-sky-400">{league.gm.playoffAppearances}</div>
              </div>
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                <div className="text-xs text-zinc-400">Seasons Coached</div>
                <div className="text-2xl font-bold tabular-nums text-zinc-200">{league.gm.seasonsCoached}</div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-5">
                <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-400 mb-3 flex items-center gap-2">
                  <Crown className="w-4 h-4 text-amber-400" /> Past Champions
                </h3>
                {league.history.champions.length === 0 ? (
                  <p className="text-sm text-zinc-500 py-6 text-center">No champions crowned yet.</p>
                ) : (
                  <div className="space-y-2">
                    {league.history.champions.map((c, i) => (
                      <div key={i} className="p-3 rounded-xl bg-zinc-950/60 border border-zinc-800/80 text-sm">
                        <div className="flex justify-between font-bold text-white">
                          <span>{c.season} — {c.teamName}</span>
                          <span className="text-xs text-zinc-400 tabular-nums">{c.record}</span>
                        </div>
                        <div className="text-xs text-zinc-400 mt-1">MVP: {c.mvpName} • FMVP: {c.fmvpName}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-5">
                <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-400 mb-3 flex items-center gap-2">
                  <Star className="w-4 h-4 text-sky-400" /> Hall of Fame
                </h3>
                {league.history.hallOfFame.length === 0 ? (
                  <p className="text-sm text-zinc-500 py-6 text-center">Retiring legends will be inducted here.</p>
                ) : (
                  <div className="space-y-2">
                    {league.history.hallOfFame.map((h, i) => (
                      <div key={i} className="p-3 rounded-xl bg-zinc-950/60 border border-zinc-800/80 text-sm flex justify-between items-center">
                        <div>
                          <div className="font-bold text-zinc-100">{h.name} <span className="text-xs font-normal text-zinc-500">({h.pos})</span></div>
                          <div className="text-xs text-zinc-400">Retired {h.retiredSeason} • {h.rings}x Champ • {h.mvps}x MVP</div>
                        </div>
                        <div className="text-xs text-right tabular-nums text-zinc-300">
                          {h.pts.toLocaleString()} PTS
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-zinc-900/95 backdrop-blur border-t border-zinc-800 flex justify-around py-2 px-1 z-30">
        {navItems.map(item => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-medium relative ${
                active ? 'text-amber-400' : 'text-zinc-500'
              }`}
            >
              <Icon className="w-5 h-5" />
              {item.label}
              {item.badge && <span className="w-1.5 h-1.5 rounded-full bg-amber-400 absolute top-1 right-2" />}
            </button>
          );
        })}
      </nav>

      {/* ==================================================================== */}
      {/* MODALS: CHAMPIONSHIP, DEADLINE, BOX SCORE, FA OFFER, SETTINGS        */}
      {/* ==================================================================== */}
      {champModalData && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-amber-500/50 rounded-2xl max-w-md w-full p-6 text-center space-y-5 shadow-2xl shadow-amber-500/10">
            <div className="mx-auto w-20 h-20 rounded-full bg-amber-500/15 border-2 border-amber-400/50 flex items-center justify-center shadow-lg shadow-amber-500/20">
              <Trophy className="w-10 h-10 text-amber-400" />
            </div>

            <div className="space-y-1.5">
              <div className="text-xs font-bold uppercase tracking-widest text-amber-400">
                Season {champModalData.season} World Champions
              </div>
              <h3 className="text-2xl font-extrabold text-white">
                {champModalData.champion.city} {champModalData.champion.name} are the Champions!
              </h3>
              {champModalData.runnerUp && (
                <p className="text-sm text-zinc-400">
                  Defeated {champModalData.runnerUp.city} {champModalData.runnerUp.name}{' '}
                  <span className="text-zinc-200 font-semibold tabular-nums">({champModalData.seriesScore})</span> in the NBA Finals
                </p>
              )}
              {champModalData.isUserChamp && (
                <div className="inline-block mt-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold">
                  Championship Dynasty! You won the title!
                </div>
              )}
            </div>

            {champModalData.fmvp && (
              <div className="bg-zinc-950/80 border border-zinc-800 rounded-xl p-4 space-y-1">
                <div className="text-[11px] font-bold uppercase tracking-wider text-amber-400 flex items-center justify-center gap-1.5">
                  <Crown className="w-3.5 h-3.5" /> Finals MVP
                </div>
                <div className="text-lg font-bold text-white">{champModalData.fmvp.name}</div>
                <div className="text-xs text-zinc-400 tabular-nums">
                  Finals Avg: <strong className="text-zinc-200">{champModalData.fmvp.ppg} PPG</strong> •{' '}
                  <strong className="text-zinc-200">{champModalData.fmvp.rpg} RPG</strong> •{' '}
                  <strong className="text-zinc-200">{champModalData.fmvp.apg} APG</strong>
                </div>
              </div>
            )}

            <button
              onClick={() => setChampModalData(null)}
              className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-sm transition-colors"
            >
              Continue to Offseason
            </button>
          </div>
        </div>
      )}

      {deadlineAlertTarget !== null && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-amber-500/40 rounded-2xl max-w-md w-full p-5 space-y-4 shadow-2xl">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-white">Trade Deadline Alert</h3>
                <p className="text-sm text-zinc-400 mt-1">
                  Simming past Game 52 will close the trade window for the rest of the season. Would you like to cancel this sim and make trades first?
                </p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
              <button
                onClick={() => {
                  setDeadlineAlertTarget(null);
                  setActiveTab('trade');
                }}
                className="flex-1 py-2.5 px-4 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-sm transition-colors"
              >
                Cancel Sim & Make Trades
              </button>
              <button
                onClick={() => {
                  const target = deadlineAlertTarget;
                  setDeadlineAlertTarget(null);
                  simulateDays(target, true);
                }}
                className="flex-1 py-2.5 px-4 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-100 font-medium text-sm transition-colors"
              >
                Continue Simming
              </button>
            </div>
          </div>
        </div>
      )}

      {selectedBoxScore && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-700 rounded-2xl max-w-2xl w-full max-h-[85vh] flex flex-col overflow-hidden">
            <div className="p-4 border-b border-zinc-800 flex items-center justify-between">
              <div className="font-bold text-white tabular-nums">
                Day {selectedBoxScore.day}: {selectedBoxScore.awayId} {selectedBoxScore.awayScore} @ {selectedBoxScore.homeId} {selectedBoxScore.homeScore}
              </div>
              <button onClick={() => setSelectedBoxScore(null)} className="p-1 text-zinc-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-4 overflow-y-auto space-y-5">
              {[
                { label: selectedBoxScore.awayId, rows: selectedBoxScore.boxScore.away },
                { label: selectedBoxScore.homeId, rows: selectedBoxScore.boxScore.home }
              ].map(side => (
                <div key={side.label}>
                  <h4 className="text-xs font-bold uppercase text-amber-400 mb-2">{side.label} Box Score</h4>
                  <table className="w-full text-xs text-left tabular-nums">
                    <thead className="text-zinc-500 border-b border-zinc-800">
                      <tr>
                        <th className="py-1.5">Player</th>
                        <th className="py-1.5 text-right">MIN</th>
                        <th className="py-1.5 text-right">PTS</th>
                        <th className="py-1.5 text-right">REB</th>
                        <th className="py-1.5 text-right">AST</th>
                        <th className="py-1.5 text-right">STL</th>
                        <th className="py-1.5 text-right">BLK</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-800/50">
                      {side.rows.map(r => (
                        <tr key={r.playerId}>
                          <td className="py-1.5 font-medium text-zinc-200">{r.name} <span className="text-zinc-500">{r.pos}</span></td>
                          <td className="py-1.5 text-right text-zinc-400">{r.min}</td>
                          <td className="py-1.5 text-right font-bold text-white">{r.pts}</td>
                          <td className="py-1.5 text-right text-zinc-300">{r.reb}</td>
                          <td className="py-1.5 text-right text-zinc-300">{r.ast}</td>
                          <td className="py-1.5 text-right text-zinc-400">{r.stl}</td>
                          <td className="py-1.5 text-right text-zinc-400">{r.blk}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {faOfferTarget && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-700 rounded-2xl max-w-md w-full p-5 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-lg text-white">Pitch Contract Offer</h3>
              <button onClick={() => setFaOfferTarget(null)} className="text-zinc-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <div className="text-sm text-zinc-300">
              <strong>{faOfferTarget.name}</strong> ({faOfferTarget.pos}, {faOfferTarget.ovr} OVR, Age {faOfferTarget.age})
            </div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs text-zinc-400 mb-1">
                  <span>Annual Salary</span>
                  <strong className="text-emerald-400 tabular-nums">${faOfferSalary}M / yr</strong>
                </div>
                <input
                  type="range"
                  min="1.5"
                  max={Math.max(1.5, Math.min(45, userCapSpace))}
                  step="0.5"
                  value={faOfferSalary}
                  onChange={(e) => setFaOfferSalary(Number(e.target.value))}
                  className="w-full accent-amber-400"
                />
              </div>
              <div>
                <div className="text-xs text-zinc-400 mb-1">Contract Length</div>
                <div className="grid grid-cols-4 gap-2">
                  {[1, 2, 3, 4].map(y => (
                    <button
                      key={y}
                      onClick={() => setFaOfferYears(y)}
                      className={`py-2 rounded-lg text-xs font-bold border ${faOfferYears === y ? 'bg-amber-500/20 border-amber-500 text-amber-300' : 'bg-zinc-950 border-zinc-800 text-zinc-400'}`}
                    >
                      {y} Yr{y > 1 ? 's' : ''}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <button onClick={submitFaOffer} className="w-full py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-sm">
              Submit Offer
            </button>
          </div>
        </div>
      )}

      {showSettingsModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-700 rounded-2xl max-w-md w-full p-5 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-lg text-white">League Settings & Data</h3>
              <button onClick={() => { setShowSettingsModal(false); setConfirmReset(false); }} className="text-zinc-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-2.5">
              <button onClick={handleExportJson} className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-sm font-medium">
                <Download className="w-4 h-4 text-emerald-400" /> Export League JSON
              </button>
              <button onClick={() => fileInputRef.current?.click()} className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-sm font-medium">
                <Upload className="w-4 h-4 text-sky-400" /> Import Custom JSON
              </button>
              <input ref={fileInputRef} type="file" accept=".json" onChange={handleImportJson} className="hidden" />

              <div className="pt-3 border-t border-zinc-800">
                {!confirmReset ? (
                  <button onClick={() => setConfirmReset(true)} className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-300 text-sm font-medium">
                    <RotateCcw className="w-4 h-4" /> Start New Dynasty
                  </button>
                ) : (
                  <div className="flex gap-2">
                    <button onClick={handleResetDynasty} className="flex-1 py-2.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-sm font-semibold">
                      Confirm Reset
                    </button>
                    <button onClick={() => setConfirmReset(false)} className="flex-1 py-2.5 rounded-lg bg-zinc-800 text-zinc-300 text-sm">
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
