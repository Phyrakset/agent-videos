# Scene and effects plan: Lesson 3.2 (Capturing Data Dependencies with Attention Mechanisms)

**Visual identity:** “Searchlight Harbor”: navy night with a dot motif. The decoder is a searchlight whose cyan beams reach the input words, and lime marks the focused word.

**Hands-on moment:** Choose: while the decoder writes “help”, which German input deserves the most attention? (3.4 s think ring, cursor press with snap zoom, then the answer: helfen, explained as helfen = help.) Illustrative attention bars then rise, with helfen highest.

**Catalog effects used (20 Video Effects):** #9 Studio Reveal (searchlight title), #6 Headline Story (2014 headline), #4 Snap Zoom (selection), #8 Growth Curve (bars rise), #3 Frame Escape (RNN cells fly out), #13 Magazine Cover (Transformer 2017), #1 Orbit (beams circling the token ring), #15 Zoom Through Cut (into the Chapter 3 focus), #5 Checklist Pop (recap)

**Versus the previous lesson:** Lesson 3.1 used a teal telegraph relay with locked states and a translation prediction. This lesson uses a navy searchlight look with a dot motif. Its interaction is a pick-the-focus choice followed by importance bars, and it adds a Bahdanau vs Self-Attention contrast board.

## Items (reading-pace timing)

| id | scene | start s | dur s | narration (Khmer) | effect cue |
|---|---|---|---|---|---|
| l01 | title | 0.00 | 8.63 | មេរៀន 3.2៖ Capturing Data Dependencies with Attention Mechanisms។ តើ Attention ដោះស្រាយបញ្ហារបស់ RNN យ៉ាងដូចម្ដេច? | #9 studio-reveal searchlight |
| l02 | recall | 8.63 | 5.80 | RNN ដំណើរការល្អសម្រាប់ប្រយោគខ្លី តែមិនល្អសម្រាប់អត្ថបទវែង ព្រោះវាមិនអាចចូលមើលពាក្យមុនៗដោយផ្ទាល់។ | short ok / long fades |
| l03 | bahdanau | 14.43 | 5.87 | នៅឆ្នាំ 2014 អ្នកស្រាវជ្រាវបានបង្កើត Bahdanau Attention Mechanism សម្រាប់ RNN។ | #6 headline-story 2014 |
| l04 | bahdanau | 20.30 | 6.80 | វាកែ Encoder-Decoder RNN ឲ្យ Decoder អាចជ្រើសចូលមើលផ្នែកផ្សេងៗនៃ Input នៅជំហាន Decode នីមួយៗ។ | beams from decoder step |
| l05 | bahdanau | 27.10 | 4.63 | មានន័យថា Decoder អាចចូលដល់ Input Tokens ទាំងអស់ ដោយជ្រើសរើស។ | all beams on |
| l06 | bahdanau | 31.73 | 5.17 | ប៉ុន្តែ Token ខ្លះសំខាន់ជាង Token ខ្លះ សម្រាប់ការបង្កើត Output Token មួយ។ | beam widths differ |
| l07 | choose | 36.90 | 6.23 | សាកជ្រើសមើល៖ ពេល Decoder បង្កើតពាក្យ help តើពាក្យ Input ណាគួរទទួល Attention ខ្លាំងជាងគេ? | question |
| h01 | choose | 43.13 | 3.40 | *(hold)* | think: which input word |
| h02 | choose | 46.53 | 1.40 | *(hold)* | simulated selection + #4 snap-zoom |
| l08 | choose | 47.93 | 5.00 | ចម្លើយ៖ helfen ព្រោះវាមានន័យថា help។ Decoder ផ្ដោតលើវាខ្លាំងជាងពាក្យដទៃ។ | answer reveal |
| l09 | weights | 52.93 | 5.33 | កម្រិតសំខាន់នេះ ត្រូវបានកំណត់ដោយ Attention Weights ដែលយើងនឹងគណនានៅមេរៀនក្រោយៗ។ | #8 growth-curve bars rise |
| h03 | weights | 58.27 | 3.80 | *(hold)* | reading: bars illustrative |
| l10 | transformer | 62.07 | 8.87 | បីឆ្នាំក្រោយមក ឆ្នាំ 2017 អ្នកស្រាវជ្រាវរកឃើញថា RNN មិនចាំបាច់ សម្រាប់ Deep Neural Networks ផ្នែក Natural Language Processing ទេ។ | #3 frame-escape RNN chain leaves |
| l11 | transformer | 70.93 | 7.47 | ពួកគេបានស្នើ Transformer Architecture ដើម ដែលមាន Self-Attention ដោយទាញគំនិតពី Bahdanau Attention។ | #13 magazine-cover Transformer |
| l12 | self | 78.40 | 8.63 | Self-Attention អនុញ្ញាតឲ្យទីតាំងនីមួយៗក្នុង Input Sequence ពិនិត្យភាពពាក់ព័ន្ធ ឬ Attend ទៅគ្រប់ទីតាំងផ្សេងទៀត ក្នុង Sequence តែមួយ។ | #1 orbit beams token to all |
| l13 | self | 87.03 | 4.87 | ដោយវិធីនេះ វាធ្វើឲ្យ Representation នៃ Input នីមួយៗ កាន់តែមានបរិបទ។ | tokens glow richer |
| l14 | self | 91.90 | 6.17 | Self-Attention ជាធាតុសំខាន់នៃ LLM សម័យថ្មី ដែលផ្អែកលើ Transformer ដូចជា GPT Series។ | GPT badge |
| h04 | self | 98.07 | 5.40 | *(hold)* | reading: Bahdanau vs Self-Attention contrast |
| l15 | self | 103.47 | 6.17 | Chapter នេះ ផ្ដោតលើការសរសេរកូដ និងយល់ Self-Attention ដែលប្រើក្នុង GPT-like Models។ | #15 zoom-through-cut to chapter focus |
| h05 | recap | 109.63 | 4.60 | *(hold)* | #5 checklist-pop recap |
| l16 | recap | 114.23 | 6.80 | មេរៀនបន្ទាប់៖ 3.3 Attending to Different Parts of the Input with Self-Attention។ | next chip |
