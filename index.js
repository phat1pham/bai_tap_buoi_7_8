let giaTri = [];
let chucNang = 0;
let viTri1 = 0;
let viTri2 = 0;

document.getElementById("chucNang").onclick = () => {
  chucNang = +document.getElementById("chucNang").value;
  let tagViTri = document.getElementById("viTri");
  if (chucNang == 6) {
    tagViTri.classList.replace("d-none", "d-flex");
  } else {
    tagViTri.classList.replace("d-flex", "d-none");
  }
};

document.getElementById("themSo").onclick = () => {
  giaTri.push(+document.getElementById("giaTri").value);
  document.getElementById("giaTri2").innerHTML = giaTri;
};

document.getElementById("lamLai").onclick = () => {
  giaTri = [];
  chucNang = 0;
  document.getElementById("giaTri2").innerHTML = "";
};

document.getElementById("thucHien").onclick = () => {
  chucNang = +document.getElementById("chucNang").value;
  viTri1 = +document.getElementById("viTri1").value;
  viTri2 = +document.getElementById("viTri2").value;

  let ketQua = null;

  if (chucNang == 1) {
    ketQua = functionName1(giaTri);
  } else if (chucNang == 2) {
    ketQua = functionName2(giaTri);
  } else if (chucNang == 3) {
    ketQua = functionName3(giaTri);
  } else if (chucNang == 4) {
    ketQua = functionName4(giaTri);
  } else if (chucNang == 5) {
    ketQua = functionName5(giaTri);
  } else if (chucNang == 6) {
    ketQua = functionName6(giaTri, viTri1, viTri2);
  } else if (chucNang == 7) {
    ketQua = functionName7(giaTri);
  } else if (chucNang == 8) {
    ketQua = functionName8(giaTri);
  } else if (chucNang == 9) {
    ketQua = functionName9(giaTri);
  } else if (chucNang == 10) {
    ketQua = functionName10(giaTri);
  }

  document.getElementById("ketQua").innerHTML = ketQua;
};

function functionName1(mang) {
  let ketQua = 0;
  for (value of mang) {
    ketQua += value;
  }
  return ketQua;
}

function functionName2(mang) {
  let ketQua = 0;
  for (value of mang) {
    if (value > 0) {
      ketQua++;
    }
  }
  return ketQua;
}

function functionName3(mang) {
  let ketQua = mang[0];
  for (value of mang) {
    if (ketQua > value) {
      ketQua = value;
    }
  }
  return ketQua;
}

function functionName4(mang) {
  let ketQua = 0;
  for (value of mang) {
    if (value > 0) {
      ketQua = value;
    }
  }
  return ketQua;
}

function functionName5(mang) {
  let ketQua = -1;
  for (let i = mang.length - 1; i >= 0; i--) {
    if (mang[i] % 2 === 0) {
      ketQua = mang[i];
      break;
    }
  }
  return ketQua;
}

function functionName6(mang, viTri1, viTri2) {
  let ketQua = [...mang];
  if (
    viTri1 < 0 ||
    viTri2 < 0 ||
    viTri1 >= ketQua.length ||
    viTri2 >= ketQua.length
  ) {
    return ketQua;
  }

  let ketQua2 = ketQua[viTri1];
  ketQua[viTri1] = ketQua[viTri2];
  ketQua[viTri2] = ketQua2;

  return ketQua;
}

function functionName7(mang) {
  let ketQua = [...mang];
  for (let i = 0; i < ketQua.length - 1; i++) {
    for (let j = 0; j < ketQua.length - 1 - i; j++) {
      if (ketQua[j] > ketQua[j + 1]) {
        let ketQua2 = ketQua[j];
        ketQua[j] = ketQua[j + 1];
        ketQua[j + 1] = ketQua2;
      }
    }
  }
  return ketQua;
}

function laSoNguyenTo(so) {
  if (so < 2) return false;

  for (let i = 2; i <= Math.sqrt(so); i++) {
    if (so % i === 0) {
      return false;
    }
  }
  return true;
}

function functionName8(mang) {
  let ketQua = -1;
  for (index in mang) {
    if (laSoNguyenTo(mang[index])) {
      ketQua = mang[index];
      break;
    }
  }
  return ketQua;
}

function functionName9(mang) {
  let ketQua = 0;

  for (index in mang) {
    if (mang[index] % 1 === 0) {
      ketQua++;
    }
  }

  return ketQua;
}

function functionName10(mang) {
  let ketQua = "Số dương = Số âm";
  let soDuong = 0;
  let soAm = 0;

  for (value of mang) {
    if (value > 0) {
      soDuong++;
    } else if (value < 0) {
      soAm++;
    }
  }
  if (soDuong > soAm) {
    ketQua = "Số dương > Số âm";
  } else {
    ketQua = "Số dương < Số âm";
  }
  return ketQua;
}
