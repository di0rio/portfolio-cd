## tl;dr

clipfix finds the corrupted part of a video clip and cuts it off **without re-encoding**, so what's left keeps its original quality. It came out of 8 Valorant clips that NVIDIA's Instant Replay saved with a broken start. It's a single executable, in Rust, and it scans a 1.1 GB clip in 0.17 s. It's open source (MIT).

[download](https://github.com/di0rio/clipfix/releases/latest) · [code](https://github.com/di0rio/clipfix)

## the problem

I had 14 Valorant clips saved by Instant Replay, and 8 of them opened grey, green or smeared. after a few seconds the picture came back, and the audio was fine the whole time.

the file looked whole: right duration, right MP4 tables, and the right size for every frame. it was what came after the size that was garbage.

my first scan fooled me. it accepted any header that looked possible, and random garbage gets that right about 11% of the time, so the damage seemed spread over 284 holes. a stricter check showed what it really was: **one continuous block at the start of each clip, 7 to 26 seconds long, and everything intact after it**.

## the cause

the next day I measured all 28 clips on the machine. the 15 with up to 850 MiB of video were clean, and the 13 with 874 MiB or more were corrupted. in those 13, the good part was always 853 to 858 MiB.

and the garbage wasn't random: it was newer frames from the same clip. the simplest reading is a 900 MB circular buffer that wraps around and writes over the start when the replay doesn't fit. NVIDIA hasn't confirmed any of this, it's what the numbers show.

## how it solves it

the lost frames aren't in the file, so no tool brings them back. what you can do is cut in the right place:

1. `scan` reads the MP4 tables and checks the structure of every frame, without decoding anything;
2. `fix` cuts at the first clean keyframe after the damage and copies the rest as it is;
3. the new file is scanned again, and it has to come out clean.

if you want to keep the duration, `pad` mode leaves the audio whole and paints the lost part black. `watch` keeps an eye on the folder and fixes each new clip. and if you have another recording of the same moment, `refill` aligns the two by the picture and fills the hole with it.

it works with H.264, HEVC and AV1, because it checks the video itself and not who recorded it.

## numbers

| what I measured | result |
| --- | --- |
| scanning a 1.1 GB, 100 s clip | **0.17 s** |
| the same scan in the first version, in Python | 1.84 s |
| random garbage caught in H.264 | 99.87% |
| random garbage caught in HEVC | 99.91% |
| false alarms on the 6 clean clips | 0 |

## decisions

**never touch the original.** the output is always a new file, and it doesn't write over anything without `--force`.

**leaving Python.** someone who plays games shouldn't have to install Python to fix a clip. the Rust version is a single executable and reads the MP4 directly, without ffprobe, which was where almost all the time went.

**cutting instead of making things up.** I looked at frame interpolation and at models that fill in video. they all need some good piece nearby, and here up to 26 seconds in a row are missing.

## status

v0.3.1, with binaries for Windows, Linux and macOS. `fix` and `watch` need ffmpeg, `scan` needs nothing. there's also a desktop app made with egui, still a preview: for now you have to build it from source.

`refill` passed the test with a good clip that I erased on purpose. it still has to be tested with the replay of a clip that really got corrupted.
