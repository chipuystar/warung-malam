// Warung Malam — every line Mama and the warung itself say. Mama remembers
// what the player already did, so the same hotspot answers differently the
// second time, and the hints always point at the one thing still missing.

export const INTRO_LINE =
  'Mama menatapmu dengan senyum lelah. "Resep sambalku hilang, Nak."';

export function mamaLine(state) {
  if (state.sambal) {
    return {
      speaker: 'Mama',
      line: '"Itu dia! Bau sambal ini… aku ingat sekarang! Terima kasih, Nak — warungku selamat!"',
    };
  }
  if (state.chili && state.mortar) {
    return {
      speaker: 'Mama',
      line: '"Cabai dan cobeknya sudah ada. Ulek cabainya di cobek itu, Nak — sambalnya akan kembali."',
    };
  }
  if (state.chili) {
    return {
      speaker: 'Mama',
      line: '"Cabai keringnya ketemu! Sekarang cobek batuku — masih terselip di bawah meja."',
    };
  }
  if (state.mortar) {
    return {
      speaker: 'Mama',
      line: '"Cobek batuku ketemu! Sekarang cabai keringnya — di rak bumbu, di atas sana."',
    };
  }
  if (state.talked) {
    return {
      speaker: 'Mama',
      line: '"Resep sambal warung ini hilang entah ke mana. Cabai kering dan cobek batuku juga raib."',
    };
  }
  return { speaker: 'Mama', line: INTRO_LINE };
}

export function shelfLine(state) {
  if (state.chili) {
    return {
      speaker: 'Rak Bumbu',
      line: 'Rak bumbunya kini tinggal toples kosong dan debu kunyit. Cabainya sudah kau ambil.',
    };
  }
  return {
    speaker: 'Rak Bumbu',
    line: 'Di antara toples kunyit dan ketumbar, sebungkus cabai kering merah menyala. Kau mengambilnya.',
  };
}

export function underCounterLine(state) {
  if (state.mortar) {
    return {
      speaker: 'Bawah Meja',
      line: 'Di bawah meja kini hanya ada kain lap dan sepotong kayu bakar. Cobeknya sudah kau ambil.',
    };
  }
  return {
    speaker: 'Bawah Meja',
    line: 'Di balik kain lap, cobek batu Mama yang berat dan dingin. Kau mengangkatnya dengan dua tangan.',
  };
}

export function combineLine() {
  return {
    speaker: 'Kamu',
    line: 'Krek… krek… Cabai kering itu kau ulek di cobek batu sampai harumnya naik. Sambal Mama kembali!',
  };
}

export function emptySpotLine() {
  const lines = [
    'Lampu gantung bergoyang pelan. Dari jalan terdengar motor lewat, lalu sunyi lagi.',
    'Wajan di atas tungku masih hangat. Malam ini warung belum menjual apa-apa.',
    'Aroma bawang goreng samar-samar masih menempel di udara malam.',
  ];
  return { speaker: 'Warung Malam', line: lines[Math.floor(Math.random() * lines.length)] };
}

export function hintLine(state) {
  if (state.sambal) return { speaker: 'Mama', line: '"Sambalnya sudah jadi, Nak. Sajikan pada Mama!"' };
  if (state.chili && state.mortar) {
    return { speaker: 'Petunjuk', line: 'Pilih cabai di tasmu, lalu klik cobeknya — ulek keduanya jadi sambal.' };
  }
  if (state.chili) return { speaker: 'Petunjuk', line: 'Cabai sudah ada. Cobek batu Mama terselip di bawah meja.' };
  if (state.mortar) return { speaker: 'Petunjuk', line: 'Cobek sudah ada. Cabai kering ada di rak bumbu.' };
  return { speaker: 'Petunjuk', line: 'Sapa Mama dulu, lalu cari cabai kering di rak bumbu dan cobek di bawah meja.' };
}
