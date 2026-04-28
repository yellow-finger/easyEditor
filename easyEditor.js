/*! easyEditor v0.1.0 | Copyright (c) 2026 TOP | Commercial use, modification, and redistribution are allowed, but the origin notice and the visible attribution label must be retained. */

const EE_PREFIX = "ee-";
const DEFAULT_LANG = "en";

const DEFAULT_EDITOR_SETTINGS = {
  typography: {
    includeWebFonts: false,
    defaultFontId: "malgun",
    defaultSizeId: "3",
    fonts: [
      { id: "malgun", label: "Malgun Gothic", labelKo: "맑은 고딕", cssClass: "ee-font-malgun", stack: '"Malgun Gothic", sans-serif', source: "local" },
      { id: "gulim", label: "Gulim", labelKo: "굴림", cssClass: "ee-font-gulim", stack: "Gulim, \"Malgun Gothic\", sans-serif", source: "local" },
      { id: "dotum", label: "Dotum", labelKo: "돋움", cssClass: "ee-font-dotum", stack: "Dotum, \"Malgun Gothic\", sans-serif", source: "local" },
      { id: "batang", label: "Batang", labelKo: "바탕", cssClass: "ee-font-batang", stack: "Batang, \"Apple SD Gothic Neo\", serif", source: "local" },
      { id: "nanum", label: "Nanum Gothic", labelKo: "나눔고딕", cssClass: "ee-font-nanum", stack: '"Nanum Gothic", sans-serif', source: "import", importUrl: "https://fonts.googleapis.com/css2?family=Nanum+Gothic:wght@400;700&display=swap" },
      { id: "apple", label: "Apple SD Gothic Neo", labelKo: "Apple SD Gothic Neo", cssClass: "ee-font-apple", stack: '"Apple SD Gothic Neo", sans-serif', source: "local" },
      { id: "noto", label: "Noto Sans KR", labelKo: "Noto Sans KR", cssClass: "ee-font-noto", stack: '"Noto Sans KR", "Malgun Gothic", sans-serif', source: "import", importUrl: "https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;600;700&display=swap" },
      { id: "serif", label: "Serif", labelKo: "명조체", cssClass: "ee-font-serif", stack: "ui-serif, Georgia, serif", source: "local" },
      { id: "mono", label: "Monospace", labelKo: "고정폭", cssClass: "ee-font-mono", stack: "ui-monospace, Consolas, monospace", source: "local" },
    ],
    fontSizes: [
      { id: "1", label: "12", labelKo: "12", cssClass: "ee-font-size-1" },
      { id: "2", label: "14", labelKo: "14", cssClass: "ee-font-size-2" },
      { id: "3", label: "16 (Default)", labelKo: "16(기본)", cssClass: "ee-font-size-3" },
      { id: "4", label: "18", labelKo: "18", cssClass: "ee-font-size-4" },
      { id: "5", label: "24", labelKo: "24", cssClass: "ee-font-size-5" },
      { id: "6", label: "32", labelKo: "32", cssClass: "ee-font-size-6" },
    ],
  },
  editor: {
    contentClassName: "easy-editor-content",
    blockClassName: "ee-block",
  },
  view: {
    wrapperClassName: "easy-editor-content",
    attachViewStylesheet: true,
  },
  feature: {
    blockRenderClasses: true,
  },
};

const EASY_EDITOR_MESSAGES = {
  en: {
    host: {
      linkedCancelConfirm: "Do you want to cancel?\nAll connected editor content will be cleared.",
      singleCancelConfirm: "Do you want to cancel?\nThe current editor content will be cleared.",
      mountError: "Failed to load the editor.",
    },
    toolbar: {
      editorAria: "Web editor",
      image: "Image",
      imageSet: "Image gallery",
      video: "Video",
      file: "File",
      link: "Link",
      quote: "Quote",
      table: "Table",
      divider: "Divider",
      fontFamily: "Font family",
      fontSize: "Font size",
      bold: "Bold",
      italic: "Italic",
      underline: "Underline",
      strike: "Strikethrough",
      textColor: "Text color",
      backgroundColor: "Background color",
      unlink: "Remove link",
      alignLeft: "Align left",
      alignCenter: "Align center",
      alignRight: "Align right",
      bulletList: "Bulleted list",
      orderedList: "Numbered list",
      outdent: "Outdent",
      indent: "Indent",
      subscript: "Subscript",
      superscript: "Superscript",
      removeFormat: "Clear formatting",
      textColorInput: "Choose text color",
      backgroundColorInput: "Choose background color",
      placeholder: "Start writing here.",
      editorBody: "Editor body",
      selectionParagraphReady: "Paragraph ready",
      brandAria: "Open Powered by Yellow Finger in a new tab",
      imageSettings: "Image settings",
      videoSettings: "Video settings",
      fileRemove: "Remove attachment",
      previewTitle: "HTML preview",
      previewDescription: "Check the current editor markup instantly.",
      copy: "Copy",
      copied: "Copied",
      copyFailed: "Failed",
      helpTitle: "Usage guide",
      helpItem1: "Use the top toolbar to insert blocks and apply text formatting.",
      helpItem2: "Links and files attach to the current selection when text is selected.",
      helpItem3: "Images, videos, and quotes are inserted as blocks in the body.",
      helpItem4: "The preview panel shows the current HTML output immediately.",
    },
    color: {
      textColor: "Text color",
      backgroundColor: "Background color",
      pickerBox: "Color picker box",
      hueSlider: "Hue slider",
      rgbLabel: "RGB",
      hexLabel: "HEX",
      rgbAria: "RGB value",
      hexAria: "HEX value",
      clearBackground: "Clear background",
    },
    common: {
      apply: "Apply",
      cancel: "Cancel",
      close: "Close",
      remove: "Remove",
      download: "Download",
      fileClear: "Clear selected file",
      widthPx: "Width (px)",
      maxWidthPx: "Max width (px)",
      caption: "Caption",
      description: "Description",
      fitViewport: "Fit to viewport",
      backgroundColor: "Background color",
      textColor: "Text color",
      fontSizePx: "Font size (px)",
      row: "Rows",
      col: "Columns",
      displayText: "Display text",
      linkUrl: "Link URL",
      fileName: "File name",
      downloadUrl: "Download URL",
      cellContentPrefix: "Cell",
      language: "Language",
      code: "Code",
      json: "JSON",
    },
    upload: {
      image: "Image",
      video: "Video",
      file: "File",
      invalidFormat: "{label} format is invalid.",
      noConfig: "{label} upload is not configured, so only URL input is available.",
      readyMax: "Upload available, up to {size}.",
      ready: "Upload available, the returned URL from the server will be saved.",
      tooLarge: "{label} exceeds the upload limit.\nYou can upload up to {size}.",
      failed: "{label} upload failed.\n{message}",
      unknownError: "Unknown error",
    },
    modal: {
      jsonPreviewTitle: "Saved data",
      jsonPreviewDescription: "Review the current editor content as JSON.",
      imageInsertTitle: "Insert image",
      imageInsertDescriptionUpload: "Upload one or more image files or add external image URLs line by line. After insertion, right-click each image to adjust width and caption.",
      imageInsertDescriptionUrlOnly: "Add external image URLs line by line. After insertion, right-click each image to adjust width and caption.",
      imageInsertSubmit: "Insert image",
      imageFileLabel: "Image files",
      imageUrlLabel: "Image URLs",
      imageAlt: "Inserted image",
      imageCaptionPlaceholder: "Enter an image caption.",
      imageSettingsTitle: "Image settings",
      imageSettingsDescriptionSingle: "Only the width and caption of the image you right-clicked will be updated.",
      imageSettingsDescriptionGeneric: "Adjust width and caption.",
      imageWidthHint: "Leave empty to use the original image width. Applying clears the initial width cap.",
      imageFitHint: "When checked, the image keeps its aspect ratio and fits within the body and viewport. If unchecked and left empty, the original image width is used.",
      videoInsertTitle: "Insert video",
      videoInsertDescriptionUpload: "Supports YouTube, Vimeo, direct links, or video file upload. Description and width are optional, and you can keep writing in the white caption line below after inserting. To replace the source, delete this block and insert a new one.",
      videoInsertDescriptionUrlOnly: "Supports YouTube, Vimeo, and direct links such as MP4. Description and width are optional, and you can keep writing in the white caption line below after inserting. To replace the source, delete this block and insert a new one.",
      videoInsertSubmit: "Insert video",
      videoFileLabel: "Video file",
      videoUrlLabel: "Video URL",
      videoWidthHint: "Leave empty to fit the content width.",
      videoCaptionPlaceholder: "Enter a video description.",
      videoCaptionHint: "You can leave it empty and write below after inserting.",
      videoTitleFallback: "Inserted video",
      videoSettingsTitle: "Video settings",
      videoSettingsDescription: "Adjust the description and maximum player width (px). For services such as YouTube, the browser may capture the context menu over the iframe, so right-click the white description area below or outside the block while editing.",
      quoteDefaultText: "Leave a memorable quote here.",
      quoteDefaultSource: "Enter the source",
      tableInsertTitle: "Insert table",
      tableInsertDescription: "Set only the row and column count. After insertion, double-click a cell to edit its content, and right-click a cell to adjust rows, columns, merge, width, and styles.",
      tableInsertSubmit: "Create table",
      tableSettingsTitle: "Table settings",
      tableSettingsDescription: "Keep the table square and change only width handling.",
      tableOverflowMode: "Width handling",
      tableOverflowScroll: "Horizontal scroll when wide",
      tableOverflowFit: "Fit current area",
      cellBackgroundTitle: "Cell background",
      cellBackgroundDescription: "Set the background color for the selected cells.",
      cellBackgroundClear: "Clear background",
      cellStyleTitle: "Cell style",
      cellStyleDescription: "Change the background color, text color, and font size of the selected cell.",
      linkInsertTitle: "Insert link",
      linkInsertDescription: "Apply a link to the selected text or add a new link label.",
      linkInsertSubmit: "Apply link",
      linkTextPlaceholder: "Link text",
      fileInsertTitle: "Attach file",
      fileInsertDescriptionUpload: "Add a file upload or an external download link as a card. After inserting, right-click the attachment card and choose Remove attachment to delete it from the body.",
      fileInsertDescriptionUrlOnly: "Add an external download link as a card. After inserting, right-click the attachment card and choose Remove attachment to delete it from the body.",
      fileInsertSubmit: "Insert file",
      fileUploadLabel: "Upload file",
      fileNamePlaceholder: "Example: proposal.pdf",
      fileDescriptionPlaceholder: "Write a short description for the file.",
      attachedFile: "Attached file",
      externalLinkFile: "External link file",
      guideTitle: "Editor guide",
      guideDescription: "Key features of the vanilla JS editor built for easyEditor.",
      sourceCodeInsertTitle: "Insert code block",
      sourceCodeInsertDescription: "Choose a language and paste your code to add a dedicated code block.",
      sourceCodeInsertSubmit: "Insert code",
      quickInsertTitle: "Add block",
      quickInsertDescription: "Choose a block to insert quickly into the body.",
    },
    alerts: {
      mergeRightMismatch: "Right merge is only available when the cells share the same row height.",
      mergeDownMismatch: "Down merge is only available when the cells share the same width.",
      lastRow: "The last row in a table cannot be removed.",
      lastCol: "The last column in a table cannot be removed.",
      mergeRequiresRectangle: "Merge is only available when two or more connected cells form a rectangle.",
    },
    tableMenu: {
      background: "Cell background",
      addRow: "Add row",
      removeRow: "Remove row",
      addCol: "Add column",
      removeCol: "Remove column",
      merge: "Merge cells",
      split: "Split cell",
      alignTop: "Align top",
      alignMiddle: "Align middle",
      alignBottom: "Align bottom",
    },
    outline: {
      title: "Title",
      quote: "Quote",
      insertedImage: "Inserted image",
      insertedVideo: "Inserted video",
      attachedFile: "Attached file",
      tableLabel: "{rows} rows × {cols} columns table",
      codeBlock: "Code block",
      divider: "Divider",
      block: "Block",
      empty: "No blocks have been added yet.",
      emptyContent: "No content",
    },
    status: {
      characters: "{count} chars",
      paragraphReady: "Paragraph ready",
      indent: "Indent block",
      heading1: "Heading 1",
      heading2: "Heading 2",
      heading3: "Heading 3",
      body: "Body",
      quote: "Quote",
      sourceCode: "Code block",
      list: "List",
      tableCell: "Table cell",
      tableHeader: "Table header",
      editing: "{label} editing",
    },
    blockLabels: {
      image: "Image",
      video: "Video",
      file: "File",
      table: "Table",
      divider: "Divider",
      quote: "Quote",
      sourceCode: "Source code",
    },
    codeLanguage: {
      html: "HTML",
      css: "CSS",
      javascript: "JavaScript",
      json: "JSON",
      bash: "Bash",
      plaintext: "Plain Text",
    },
  },
  ko: {
    host: {
      linkedCancelConfirm: "취소하시겠습니까?\n연결된 에디터 내용이 모두 삭제됩니다.",
      singleCancelConfirm: "취소하시겠습니까?\n작성한 내용이 삭제됩니다.",
      mountError: "에디터를 불러오지 못했습니다.",
    },
    toolbar: {
      editorAria: "웹 에디터",
      image: "사진",
      imageSet: "사진 묶음",
      video: "동영상",
      file: "파일",
      link: "링크",
      quote: "인용구",
      table: "표",
      divider: "구분선",
      fontFamily: "글꼴",
      fontSize: "글자 크기",
      bold: "굵게",
      italic: "기울임",
      underline: "밑줄",
      strike: "취소선",
      textColor: "글자색",
      backgroundColor: "배경색",
      unlink: "링크 해제",
      alignLeft: "왼쪽 정렬",
      alignCenter: "가운데 정렬",
      alignRight: "오른쪽 정렬",
      bulletList: "글머리 기호",
      orderedList: "번호 목록",
      outdent: "내어쓰기",
      indent: "들여쓰기",
      subscript: "아래 첨자",
      superscript: "위 첨자",
      removeFormat: "서식 지우기",
      textColorInput: "글자색 선택",
      backgroundColorInput: "배경색 선택",
      placeholder: "내용을 입력해 보세요.",
      editorBody: "에디터 본문",
      selectionParagraphReady: "문단 준비됨",
      brandAria: "Powered by Yellow Finger 새 창 열기",
      imageSettings: "이미지 설정",
      videoSettings: "동영상 설정",
      fileRemove: "첨부 제거",
      previewTitle: "HTML 미리보기",
      previewDescription: "현재 에디터의 마크업을 바로 확인할 수 있습니다.",
      copy: "복사",
      copied: "복사됨",
      copyFailed: "실패",
      helpTitle: "사용 안내",
      helpItem1: "상단 도구 영역에서 블록 삽입과 텍스트 서식을 적용할 수 있습니다.",
      helpItem2: "링크와 파일은 선택한 텍스트가 있으면 해당 위치에 연결됩니다.",
      helpItem3: "이미지, 동영상, 인용구는 본문 안에 블록 형태로 들어갑니다.",
      helpItem4: "미리보기 패널에서는 현재 HTML 결과를 바로 확인할 수 있습니다.",
    },
    color: {
      textColor: "글자색",
      backgroundColor: "배경색",
      pickerBox: "색상 선택 박스",
      hueSlider: "색조 선택",
      rgbLabel: "RGB",
      hexLabel: "HEX",
      rgbAria: "RGB 값",
      hexAria: "HEX 값",
      clearBackground: "배경삭제",
    },
    common: {
      apply: "적용",
      cancel: "취소",
      close: "닫기",
      remove: "제거",
      download: "다운로드",
      fileClear: "선택 파일 지우기",
      widthPx: "너비(px)",
      maxWidthPx: "최대 너비(px)",
      caption: "캡션",
      description: "설명",
      fitViewport: "화면 사이즈에 맞추기",
      backgroundColor: "배경색",
      textColor: "글자색",
      fontSizePx: "글자 크기(px)",
      row: "행",
      col: "열",
      displayText: "표시할 텍스트",
      linkUrl: "링크 URL",
      fileName: "파일명",
      downloadUrl: "다운로드 URL",
      cellContentPrefix: "내용",
      language: "언어",
      code: "코드",
      json: "JSON",
    },
    upload: {
      image: "이미지",
      video: "동영상",
      file: "파일",
      invalidFormat: "{label} 형식이 올바르지 않습니다.",
      noConfig: "{label} 업로드 설정이 없어 URL만 입력할 수 있습니다.",
      readyMax: "업로드 가능, 최대 {size}까지 허용됩니다.",
      ready: "업로드 가능, 서버 응답 URL을 저장합니다.",
      tooLarge: "{label} 용량이 제한을 초과했습니다.\n최대 {size}까지 업로드할 수 있습니다.",
      failed: "{label} 업로드에 실패했습니다.\n{message}",
      unknownError: "알 수 없는 오류",
    },
    modal: {
      jsonPreviewTitle: "저장 데이터",
      jsonPreviewDescription: "현재 에디터에 등록된 내용을 JSON으로 확인합니다.",
      imageInsertTitle: "사진 삽입",
      imageInsertDescriptionUpload: "이미지 파일을 여러 장 업로드하거나 외부 이미지 URL을 줄 단위로 넣을 수 있습니다. 넣은 뒤에는 각 이미지를 우클릭해 너비·캡션 등을 조절할 수 있어요.",
      imageInsertDescriptionUrlOnly: "외부 이미지 URL을 줄 단위로 넣을 수 있습니다. 넣은 뒤에는 각 이미지를 우클릭해 너비·캡션 등을 조절할 수 있어요.",
      imageInsertSubmit: "사진 넣기",
      imageFileLabel: "이미지 파일",
      imageUrlLabel: "이미지 URL",
      imageAlt: "삽입된 이미지",
      imageCaptionPlaceholder: "이미지 설명을 입력하세요.",
      imageSettingsTitle: "이미지 설정",
      imageSettingsDescriptionSingle: "지금 우클릭한 이 이미지의 너비·캡션만 바뀝니다.",
      imageSettingsDescriptionGeneric: "너비와 캡션을 조절합니다.",
      imageWidthHint: "비우면 이미지 원본에 맞춥니다. 적용 시 삽입 직후의 너비 제한이 해제됩니다.",
      imageFitHint: "체크 시 본문 너비와 화면(뷰포트) 안에 비율을 유지하며 맞춥니다. 체크 해제 후 비우면 이미지 원본에 맞춥니다.",
      videoInsertTitle: "동영상 삽입",
      videoInsertDescriptionUpload: "유튜브, 비메오, 직접 링크 또는 동영상 파일 업로드를 지원합니다. 설명·너비는 비워 두셔도 되고, 넣으신 뒤 아래 흰색 설명 줄에서 이어서 적으셔도 됩니다. 다른 영상이나 링크로 바꾸실 때는 이 블록을 지우고 새로 넣어 주세요.",
      videoInsertDescriptionUrlOnly: "유튜브, 비메오, MP4 같은 직접 링크를 지원합니다. 설명·너비는 비워 두셔도 되고, 넣으신 뒤 아래 흰색 설명 줄에서 이어서 적으셔도 됩니다. 다른 영상이나 링크로 바꾸실 때는 이 블록을 지우고 새로 넣어 주세요.",
      videoInsertSubmit: "동영상 넣기",
      videoFileLabel: "동영상 파일",
      videoUrlLabel: "동영상 URL",
      videoWidthHint: "비우면 본문 너비에 맞춰져요.",
      videoCaptionPlaceholder: "영상 설명을 입력하세요.",
      videoCaptionHint: "비워 두셔도 되고, 넣은 뒤 아래 줄에서 적으셔도 됩니다.",
      videoTitleFallback: "삽입된 동영상",
      videoSettingsTitle: "동영상 설정",
      videoSettingsDescription: "설명과 플레이어 최대 너비(px)를 바꿀 수 있습니다. 유튜브 등 iframe 위에서는 브라우저가 우클릭을 가로채므로, 편집 중에는 아래 흰색 설명란(또는 블록 바깥)에서 우클릭해 이 창을 여세요.",
      quoteDefaultText: "인상적인 문장을 남겨보세요.",
      quoteDefaultSource: "출처를 입력하세요",
      tableInsertTitle: "표 삽입",
      tableInsertDescription: "행과 열 개수만 정합니다. 표를 넣은 뒤 셀을 더블클릭하면 내용을 고칠 수 있고, 셀을 우클릭하면 행·열 추가·병합·너비·스타일 등을 조절할 수 있어요.",
      tableInsertSubmit: "표 만들기",
      tableSettingsTitle: "표 설정",
      tableSettingsDescription: "표는 각진 형태로 유지하고, 너비 처리만 변경합니다.",
      tableOverflowMode: "너비 처리",
      tableOverflowScroll: "넓으면 가로 스크롤",
      tableOverflowFit: "현재 영역에 맞춤",
      cellBackgroundTitle: "셀 배경색",
      cellBackgroundDescription: "선택한 셀의 배경색을 설정합니다.",
      cellBackgroundClear: "배경 제거",
      cellStyleTitle: "셀 스타일",
      cellStyleDescription: "현재 선택한 셀의 배경색, 글자색, 글자 크기를 바꿉니다.",
      linkInsertTitle: "링크 삽입",
      linkInsertDescription: "선택한 텍스트에 링크를 걸거나 새 링크 문구를 추가할 수 있습니다.",
      linkInsertSubmit: "링크 적용",
      linkTextPlaceholder: "링크 텍스트",
      fileInsertTitle: "파일 첨부",
      fileInsertDescriptionUpload: "파일 업로드 또는 외부 다운로드 링크를 카드 형태로 추가합니다. 넣은 뒤에는 본문의 첨부 카드에서 우클릭한 다음 「첨부 제거」를 고르시면 본문에서 지울 수 있어요.",
      fileInsertDescriptionUrlOnly: "외부 다운로드 링크를 카드 형태로 추가합니다. 넣은 뒤에는 본문의 첨부 카드에서 우클릭한 다음 「첨부 제거」를 고르시면 본문에서 지울 수 있어요.",
      fileInsertSubmit: "파일 넣기",
      fileUploadLabel: "파일 업로드",
      fileNamePlaceholder: "예: 기획서.pdf",
      fileDescriptionPlaceholder: "파일에 대한 설명을 적어보세요.",
      attachedFile: "첨부 파일",
      externalLinkFile: "외부 링크 파일",
      guideTitle: "에디터 가이드",
      guideDescription: "직접 만든 바닐라 JS 에디터의 주요 기능입니다.",
      sourceCodeInsertTitle: "소스코드 삽입",
      sourceCodeInsertDescription: "언어와 코드를 넣으면 별도의 코드 블록으로 추가됩니다.",
      sourceCodeInsertSubmit: "코드 넣기",
      quickInsertTitle: "블록 추가",
      quickInsertDescription: "본문에 넣을 블록을 빠르게 선택하세요.",
    },
    alerts: {
      mergeRightMismatch: "오른쪽 병합은 같은 행 높이의 셀에서만 가능합니다.",
      mergeDownMismatch: "아래 병합은 같은 너비의 셀에서만 가능합니다.",
      lastRow: "표에서 마지막 행은 삭제할 수 없습니다.",
      lastCol: "표에서 마지막 열은 삭제할 수 없습니다.",
      mergeRequiresRectangle: "병합은 사각형으로 이어진 셀을 2개 이상 선택했을 때만 가능합니다.",
    },
    tableMenu: {
      background: "셀 배경",
      addRow: "행 추가",
      removeRow: "행 제거",
      addCol: "열 추가",
      removeCol: "열 제거",
      merge: "셀 병합",
      split: "셀 나누기",
      alignTop: "위쪽 정렬",
      alignMiddle: "중앙 정렬",
      alignBottom: "아래쪽 정렬",
    },
    outline: {
      title: "제목",
      quote: "인용문",
      insertedImage: "삽입된 사진",
      insertedVideo: "삽입된 동영상",
      attachedFile: "첨부 파일",
      tableLabel: "{rows}행 {cols}열 표",
      codeBlock: "코드 블록",
      divider: "구분선",
      block: "블록",
      empty: "아직 추가된 블록이 없습니다.",
      emptyContent: "내용 없음",
    },
    status: {
      characters: "{count}자",
      paragraphReady: "문단 준비됨",
      indent: "들여쓰기",
      heading1: "제목 1",
      heading2: "제목 2",
      heading3: "제목 3",
      body: "본문",
      quote: "인용문",
      sourceCode: "소스코드",
      list: "목록",
      tableCell: "표 셀",
      tableHeader: "표 헤더",
      editing: "{label} 편집 중",
    },
    blockLabels: {
      image: "사진",
      video: "동영상",
      file: "파일",
      table: "표",
      divider: "구분선",
      quote: "인용구",
      sourceCode: "소스코드",
    },
    codeLanguage: {
      html: "HTML",
      css: "CSS",
      javascript: "JavaScript",
      json: "JSON",
      bash: "Bash",
      plaintext: "Plain Text",
    },
  },
};

function normalizeEasyEditorLang(value) {
  return String(value || DEFAULT_LANG).toLowerCase() === "ko" ? "ko" : "en";
}

function getEasyEditorMessages(lang) {
  return EASY_EDITOR_MESSAGES[normalizeEasyEditorLang(lang)] || EASY_EDITOR_MESSAGES.en;
}

function getEasyEditorMessage(lang, path, params = {}) {
  const segments = String(path || "").split(".");
  let current = getEasyEditorMessages(lang);
  for (const segment of segments) {
    current = current?.[segment];
    if (current == null) break;
  }

  const fallback = segments.reduce((value, key) => value?.[key], EASY_EDITOR_MESSAGES.en);
  const template = typeof current === "string" ? current : (typeof fallback === "string" ? fallback : path);
  return template.replace(/\{(\w+)\}/g, (_, key) => String(params[key] ?? ""));
}

function getEasyEditorLocalizedLabel(item, lang) {
  if (!item || typeof item !== "object") {
    return "";
  }
  if (normalizeEasyEditorLang(lang) === "ko" && item.labelKo) {
    return String(item.labelKo);
  }
  return String(item.label || item.id || "");
}

function isPlainObject(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function deepMergeEditorSettings(base, override) {
  if (!isPlainObject(override)) {
    return base;
  }

  const result = { ...base };

  Object.keys(override).forEach((key) => {
    const baseValue = base[key];
    const overrideValue = override[key];

    if (overrideValue === undefined) {
      return;
    }

    if (isPlainObject(baseValue) && isPlainObject(overrideValue)) {
      result[key] = deepMergeEditorSettings(baseValue, overrideValue);
      return;
    }

    result[key] = overrideValue;
  });

  return result;
}

function mergeTypographyFonts(defaultFonts, extraFonts) {
  if (!Array.isArray(extraFonts) || !extraFonts.length) {
    return defaultFonts;
  }
  const seen = new Set(defaultFonts.map((font) => font.id));
  const merged = [...defaultFonts];
  extraFonts.forEach((font) => {
    if (!font || !font.id || seen.has(font.id)) return;
    seen.add(font.id);
    merged.push({
      id: String(font.id),
      label: String(font.label || font.id),
      labelKo: font.labelKo ? String(font.labelKo) : "",
      cssClass: String(font.cssClass || `${EE_PREFIX}font-${font.id}`),
      stack: String(font.stack || "sans-serif"),
      source: font.source === "import" ? "import" : "local",
      importUrl: font.importUrl ? String(font.importUrl) : "",
    });
  });
  return merged;
}

function createEditorSettingsSnapshot(options = {}) {
  const rawTypo = options.typography && isPlainObject(options.typography) ? options.typography : {};
  const { fonts: rawFonts, ...typoRest } = rawTypo;
  const mergedTypo = deepMergeEditorSettings(DEFAULT_EDITOR_SETTINGS.typography, typoRest);
  const fonts = Array.isArray(rawFonts)
    ? mergeTypographyFonts(DEFAULT_EDITOR_SETTINGS.typography.fonts, rawFonts)
    : mergedTypo.fonts ?? DEFAULT_EDITOR_SETTINGS.typography.fonts;
  return deepMergeEditorSettings(DEFAULT_EDITOR_SETTINGS, {
    ...options,
    typography: { ...mergedTypo, fonts },
  });
}

(function () {
  const GLOBAL_NAME = "easyEditor";
  const DEFAULT_HEIGHT = 860;
  const DEFAULT_WIDTH = 756;
  const STYLE_FILE_NAME = "easyEditor.css";
  const VIEW_STYLE_FILE_NAME = "easyEditor-view.css";

  const INITIAL_SCRIPT_SOURCE = document.currentScript?.src || new URL("easyEditor.js", window.location.href).toString();
  const DIRECT_EDITOR_TEMPLATE = String.raw`
    <div class="app-shell">
      <main class="workspace workspace--editor-only">
        <section class="editor-pane">
          <div class="page-frame">
            <section class="editor-shell" aria-label="Web editor">
              <header class="topbar">
                <div class="toolbar-row toolbar-row--insert">
                  <button class="toolbar-button toolbar-button--stack" type="button" data-insert="image" title="Image">
                    <span class="icon icon-image" aria-hidden="true"></span>
                    <span>Image</span>
                  </button>
                  <button class="toolbar-button toolbar-button--stack" type="button" data-insert="video" title="Video">
                    <span class="icon icon-video" aria-hidden="true"></span>
                    <span>Video</span>
                  </button>
                  <button class="toolbar-button toolbar-button--stack" type="button" data-insert="file" title="File">
                    <span class="icon icon-file" aria-hidden="true"></span>
                    <span>File</span>
                  </button>
                  <button class="toolbar-button toolbar-button--stack" type="button" data-insert="link" title="Link">
                    <span class="icon icon-link" aria-hidden="true"></span>
                    <span>Link</span>
                  </button>
                  <button class="toolbar-button toolbar-button--stack" type="button" data-insert="quote" title="Quote">
                    <span class="icon icon-quote" aria-hidden="true"></span>
                    <span>Quote</span>
                  </button>
                  <button class="toolbar-button toolbar-button--stack" type="button" data-insert="table" title="Table">
                    <span class="icon icon-table" aria-hidden="true"></span>
                    <span>Table</span>
                  </button>
                  <button class="toolbar-button toolbar-button--stack" type="button" data-insert="divider" title="Divider">
                    <span class="icon icon-divider" aria-hidden="true"></span>
                    <span>Divider</span>
                  </button>
                </div>

                <div class="toolbar-row toolbar-row--format">
                  <label class="select-wrap">
                    <select id="fontFamilySelect" aria-label="Font family" data-ee-typography="font"></select>
                  </label>

                  <label class="select-wrap select-wrap--small">
                    <select id="fontSizeSelect" aria-label="Font size" data-ee-typography="size"></select>
                  </label>

                  <span class="toolbar-divider" aria-hidden="true"></span>

                  <button class="toolbar-button toolbar-button--icon" type="button" data-command="bold" title="Bold">
                    <strong>B</strong>
                  </button>
                  <button class="toolbar-button toolbar-button--icon" type="button" data-command="italic" title="Italic">
                    <em>I</em>
                  </button>
                  <button class="toolbar-button toolbar-button--icon" type="button" data-command="underline" title="Underline">
                    <span class="u-icon">U</span>
                  </button>
                  <button class="toolbar-button toolbar-button--icon" type="button" data-command="strikeThrough" title="Strikethrough">
                    <span class="strike-icon">S</span>
                  </button>
                  <button class="toolbar-button toolbar-button--icon" type="button" data-color-trigger="foreColor" title="Text color">
                    <span class="color-chip color-chip--text">A</span>
                  </button>
                  <button class="toolbar-button toolbar-button--icon" type="button" data-color-trigger="hiliteColor" title="Background color">
                    <span class="color-chip color-chip--highlight">T</span>
                  </button>
                  <button class="toolbar-button toolbar-button--icon" type="button" data-link-action="unlink" title="Remove link" disabled>
                    <span class="icon icon-link-off" aria-hidden="true"></span>
                  </button>

                  <span class="toolbar-divider" aria-hidden="true"></span>

                  <button class="toolbar-button toolbar-button--icon" type="button" data-command="justifyLeft" title="Align left">
                    <span class="icon icon-align-left" aria-hidden="true"></span>
                  </button>
                  <button class="toolbar-button toolbar-button--icon" type="button" data-command="justifyCenter" title="Align center">
                    <span class="icon icon-align-center" aria-hidden="true"></span>
                  </button>
                  <button class="toolbar-button toolbar-button--icon" type="button" data-command="justifyRight" title="Align right">
                    <span class="icon icon-align-right" aria-hidden="true"></span>
                  </button>
                  <button class="toolbar-button toolbar-button--icon" type="button" data-command="insertUnorderedList" title="Bulleted list">
                    <span class="icon icon-list-bullet" aria-hidden="true"></span>
                  </button>
                  <button class="toolbar-button toolbar-button--icon" type="button" data-command="insertOrderedList" title="Numbered list">
                    <span class="icon icon-list-number" aria-hidden="true"></span>
                  </button>
                  <button class="toolbar-button toolbar-button--icon" type="button" data-command="outdent" title="Outdent">
                    <span class="icon icon-outdent" aria-hidden="true"></span>
                  </button>
                  <button class="toolbar-button toolbar-button--icon" type="button" data-command="indent" title="Indent">
                    <span class="icon icon-indent" aria-hidden="true"></span>
                  </button>
                  <button class="toolbar-button toolbar-button--icon" type="button" data-command="subscript" title="Subscript">
                    <span class="script-icon script-icon--sub" aria-hidden="true">
                      <span class="script-icon__base">T</span>
                      <span class="script-icon__mark">1</span>
                    </span>
                  </button>
                  <button class="toolbar-button toolbar-button--icon" type="button" data-command="superscript" title="Superscript">
                    <span class="script-icon script-icon--sup" aria-hidden="true">
                      <span class="script-icon__base">T</span>
                      <span class="script-icon__mark">1</span>
                    </span>
                  </button>
                  <button class="toolbar-button toolbar-button--icon" type="button" data-command="removeFormat" title="Clear formatting">
                    <span class="icon icon-eraser" aria-hidden="true"></span>
                  </button>
                  <input id="textColorInput" class="hidden-color-input" type="color" value="#232629" aria-label="Choose text color">
                  <input id="highlightColorInput" class="hidden-color-input" type="color" value="#fff0bf" aria-label="Choose background color">
                </div>

                <div id="colorPopover" class="color-popover" hidden aria-hidden="true">
                  <div class="color-popover__header">
                    <div class="color-popover__title-wrap">
                      <strong id="colorPopoverTitle">Text color</strong>
                      <div id="colorPopoverSwatch" class="color-popover__swatch" aria-hidden="true"></div>
                    </div>
                  </div>
                  <div class="color-popover__picker-shell">
                    <div id="colorPopoverCanvas" class="color-popover__canvas" tabindex="0" aria-label="Color picker box">
                      <span id="colorPopoverCanvasIndicator" class="color-popover__indicator" aria-hidden="true"></span>
                    </div>
                    <div
                      id="colorPopoverHue"
                      class="color-popover__hue"
                      tabindex="0"
                      role="slider"
                      aria-label="Hue slider"
                      aria-valuemin="0"
                      aria-valuemax="360"
                      aria-valuenow="0"
                    >
                      <span id="colorPopoverHueThumb" class="color-popover__hue-thumb" aria-hidden="true"></span>
                    </div>
                  </div>
                  <div class="color-popover__field">
                    <label for="colorPopoverRgbInput">RGB</label>
                    <input id="colorPopoverRgbInput" class="color-popover__input" type="text" value="rgb(35, 38, 41)" aria-label="RGB value">
                  </div>
                  <div class="color-popover__field">
                    <label for="colorPopoverHexInput">HEX</label>
                    <input id="colorPopoverHexInput" class="color-popover__input" type="text" value="#232629" aria-label="HEX value">
                  </div>
                  <div class="color-popover__actions">
                    <button id="colorPopoverClearButton" class="ghost-button" type="button" hidden>Clear background</button>
                    <button id="colorPopoverCancelButton" class="ghost-button" type="button">Cancel</button>
                    <button id="colorPopoverApplyButton" class="primary-button" type="button">Apply</button>
                  </div>
                </div>
              </header>

              <div
                id="editor"
                class="editor easy-editor-content"
                contenteditable="true"
                spellcheck="true"
                data-placeholder="Start writing here."
                data-initial-mode="empty"
                aria-label="Editor body"
              ></div>

              <div class="status-bar">
                <div class="status-bar__info">
                  <span id="selectionStatus">Paragraph ready</span>
                  <span id="statsStatus"><!-- 0자 --></span>
                </div>
                <a
                  class="status-bar__brand"
                  href="https://yellow-finger.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Powered by Yellow Finger in a new tab"
                >Powered by Yellow Finger</a>
              </div>

              <div id="tableContextToolbar" class="context-toolbar context-toolbar--table" hidden>
                <button type="button" class="ghost-button ghost-button--tiny" data-table-action="add-row">Add row</button>
                <button type="button" class="ghost-button ghost-button--tiny" data-table-action="add-col">Add column</button>
                <button type="button" class="ghost-button ghost-button--tiny" data-table-action="merge-right">Merge right</button>
                <button type="button" class="ghost-button ghost-button--tiny" data-table-action="merge-down">Merge down</button>
                <button type="button" class="ghost-button ghost-button--tiny" data-table-action="split">Split</button>
                <button type="button" class="ghost-button ghost-button--tiny" data-table-action="cell-style">Cell style</button>
                <button type="button" class="ghost-button ghost-button--tiny" data-table-action="table-style">Table settings</button>
                <button type="button" class="ghost-button ghost-button--tiny" data-table-action="insert-after">Insert below</button>
              </div>

              <div id="imageContextToolbar" class="context-toolbar context-toolbar--image" hidden>
                <button type="button" class="ghost-button ghost-button--tiny" data-image-action="edit">Image settings</button>
              </div>

              <div id="videoContextToolbar" class="context-toolbar context-toolbar--video" hidden>
                <button type="button" class="ghost-button ghost-button--tiny" data-video-action="edit">Video settings</button>
              </div>

              <div id="fileContextToolbar" class="context-toolbar context-toolbar--file" hidden>
                <button type="button" class="ghost-button ghost-button--tiny" data-file-action="remove">Remove attachment</button>
              </div>
            </section>
          </div>
        </section>
      </main>

      <aside id="previewDrawer" class="preview-drawer" aria-hidden="true">
        <div class="preview-drawer__header">
          <div>
            <strong>HTML preview</strong>
            <p>Check the current editor markup instantly.</p>
          </div>
          <button id="copyHtmlButton" class="ghost-button" type="button">Copy</button>
        </div>
        <pre id="htmlPreview" class="html-preview"></pre>
      </aside>
    </div>

    <div id="modalBackdrop" class="modal-backdrop" hidden>
      <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
        <div class="modal__header">
          <div>
            <h2 id="modalTitle"></h2>
            <p id="modalDescription"></p>
          </div>
        </div>
        <form id="modalForm" class="modal__body"></form>
      </div>
    </div>

    <template id="helpTemplate">
      <div class="help-sheet">
        <h3>Usage guide</h3>
        <ul>
          <li>Use the top toolbar to insert blocks and apply text formatting.</li>
          <li>Links and files attach to the current selection when text is selected.</li>
          <li>Images, videos, and quotes are inserted as blocks in the body.</li>
          <li>The preview panel shows the current HTML output immediately.</li>
        </ul>
      </div>
    </template>`;
  const instances = new Map();
  const sharedControlRegistry = {
    save: new Map(),
    cancel: new Map(),
  };
  const formRegistry = new WeakMap();
  let instanceSerial = 0;
  let batchSerial = 0;

  function nextInstanceId() {
    instanceSerial += 1;
    return `easy-editor-${instanceSerial}`;
  }

  function nextBatchId(prefix = "batch") {
    batchSerial += 1;
    return `${prefix}-${batchSerial}`;
  }

  function toPositiveNumber(value, fallback) {
    const numericValue = Number(value);
    return Number.isFinite(numericValue) && numericValue > 0 ? numericValue : fallback;
  }

  function toCssSize(value, fallback) {
    if (typeof value === "number") {
      return `${toPositiveNumber(value, fallback)}px`;
    }

    if (typeof value === "string") {
      const trimmedValue = value.trim();
      if (!trimmedValue) {
        return `${fallback}px`;
      }

      if (/^\d+(?:\.\d+)?$/.test(trimmedValue)) {
        return `${trimmedValue}px`;
      }

      return trimmedValue;
    }

    return `${fallback}px`;
  }

  function toBoolean(value, fallback) {
    if (value == null || value === "") return fallback;
    if (typeof value === "boolean") return value;
    const normalized = String(value).trim().toLowerCase();
    if (normalized === "true") return true;
    if (normalized === "false") return false;
    return fallback;
  }

  function resolveElement(target) {
    if (!target) return null;
    if (target instanceof HTMLElement) return target;
    if (typeof target === "string") {
      return document.getElementById(target) || document.querySelector(target);
    }
    return null;
  }

  function clonePlainObject(value) {
    if (!value || typeof value !== "object" || Array.isArray(value)) {
      return {};
    }

    return { ...value };
  }

  function normalizeMaxSizeBytes(maxSizeBytes, maxSizeMB) {
    const explicitBytes = Number(maxSizeBytes);
    if (Number.isFinite(explicitBytes) && explicitBytes > 0) {
      return Math.round(explicitBytes);
    }

    const explicitMB = Number(maxSizeMB);
    if (Number.isFinite(explicitMB) && explicitMB > 0) {
      return Math.round(explicitMB * 1024 * 1024);
    }

    return 0;
  }

  function normalizeUploadItem(item) {
    if (!item || typeof item !== "object" || !item.url) {
      return null;
    }

    return {
      url: String(item.url),
      method: String(item.method || "POST").toUpperCase(),
      fieldName: String(item.fieldName || "file"),
      responsePath: String(item.responsePath || "url"),
      namePath: item.namePath ? String(item.namePath) : "",
      sizePath: item.sizePath ? String(item.sizePath) : "",
      headers: clonePlainObject(item.headers),
      extraFields: clonePlainObject(item.extraFields),
      credentials: String(item.credentials || "same-origin"),
      maxSizeBytes: normalizeMaxSizeBytes(item.maxSizeBytes, item.maxSizeMB),
    };
  }

  function normalizeUploadConfig(upload) {
    return {
      image: normalizeUploadItem(upload?.image),
      video: normalizeUploadItem(upload?.video),
      file: normalizeUploadItem(upload?.file),
    };
  }

  function resolveAssetUrl(scriptSource, assetPath) {
    const base = scriptSource || INITIAL_SCRIPT_SOURCE || window.location.href;
    return new URL(assetPath, base).toString();
  }

  function resolveButtonTarget(target) {
    if (!target) return null;
    if (target instanceof HTMLElement) return target;
    if (typeof target === "string") {
      return document.getElementById(target) || document.querySelector(target);
    }
    return null;
  }

  function getControlId(options, key) {
    return options?.[`${key}ButtonId`] || options?.buttons?.[key] || options?.buttonIds?.[key] || "";
  }

  function createDirectRuntimeBridge(record, shadowRoot, mountShell) {
    const messageListeners = new Set();
    const resizeListenerMap = new Map();
    const shadowListenerMap = new Map();
    const runtimeParent = {
      postMessage(message) {
        processRecordMessage(record, message || {});
      },
    };

    const runtimeWindow = {
      parent: runtimeParent,
      document: window.document,
      location: window.location,
      navigator: window.navigator,
      getSelection: window.getSelection.bind(window),
      getComputedStyle: window.getComputedStyle.bind(window),
      setTimeout: window.setTimeout.bind(window),
      alert: window.alert.bind(window),
      confirm: window.confirm.bind(window),
    };
    runtimeWindow.addEventListener = (type, handler, options) => {
      if (type === "message") {
        messageListeners.add(handler);
        return;
      }

      if (type === "resize") {
        resizeListenerMap.set(handler, options);
        window.addEventListener(type, handler, options);
        return;
      }

      window.addEventListener(type, handler, options);
    };
    runtimeWindow.removeEventListener = (type, handler, options) => {
      if (type === "message") {
        messageListeners.delete(handler);
        return;
      }

      if (type === "resize") {
        const boundOptions = resizeListenerMap.get(handler) ?? options;
        resizeListenerMap.delete(handler);
        window.removeEventListener(type, handler, boundOptions);
        return;
      }

      window.removeEventListener(type, handler, options);
    };

    const runtimeDocument = {
      querySelector(selector) {
        return shadowRoot.querySelector(selector);
      },
      querySelectorAll(selector) {
        return shadowRoot.querySelectorAll(selector);
      },
      createElement(tagName) {
        return document.createElement(tagName);
      },
      createTextNode(text) {
        return document.createTextNode(text);
      },
      createDocumentFragment() {
        return document.createDocumentFragment();
      },
      createRange() {
        return document.createRange();
      },
      execCommand(command, showUi, value) {
        if (typeof document.execCommand !== "function") {
          return false;
        }

        return document.execCommand(command, showUi, value);
      },
      addEventListener(type, handler, options) {
        const target = type === "selectionchange" ? document : shadowRoot;
        target.addEventListener(type, handler, options);
        shadowListenerMap.set(handler, { target, type, options });
      },
      removeEventListener(type, handler, options) {
        const listenerEntry = shadowListenerMap.get(handler);
        const target = listenerEntry?.target || (type === "selectionchange" ? document : shadowRoot);
        const boundOptions = listenerEntry?.options ?? options;
        target.removeEventListener(type, handler, boundOptions);
        shadowListenerMap.delete(handler);
      },
      get body() {
        return {
          classList: {
            contains(className) {
              return className === "easy-editor-root-page";
            },
          },
          get scrollHeight() {
            return mountShell.scrollHeight;
          },
        };
      },
      get documentElement() {
        return {
          get scrollHeight() {
            return mountShell.scrollHeight;
          },
        };
      },
    };

    record.unbinders.push(() => {
      resizeListenerMap.forEach((options, handler) => {
        window.removeEventListener("resize", handler, options);
      });

      shadowListenerMap.forEach(({ target, type, options }, handler) => {
        target.removeEventListener(type, handler, options);
      });

      messageListeners.clear();
      resizeListenerMap.clear();
      shadowListenerMap.clear();
    });

    return {
      document: runtimeDocument,
      window: runtimeWindow,
      dispatchMessage(data) {
        const event = { data };
        messageListeners.forEach((listener) => listener.call(runtimeWindow, event));
      },
    };
  }

  async function initializeDirectMount(record, options = {}) {
    const templateMarkup = DIRECT_EDITOR_TEMPLATE;
    const styleUrl = resolveAssetUrl(options.scriptSrc || INITIAL_SCRIPT_SOURCE, STYLE_FILE_NAME);
    const width = toCssSize(options.width, DEFAULT_WIDTH);
    const editorMinHeight = `${toPositiveNumber(options.height, DEFAULT_HEIGHT)}px`;

    const mountShell = document.createElement("div");
    mountShell.className = "easy-editor-direct-mount";
    mountShell.style.width = width;
    mountShell.style.maxWidth = "100%";
    mountShell.style.marginInline = "auto";
    mountShell.style.background = "transparent";

    const shadowRoot = mountShell.attachShadow({ mode: "open" });
    shadowRoot.innerHTML = `
      <link rel="stylesheet" href="${styleUrl}">
      <style>
        :host {
          display: block;
        }

        .easy-editor-direct-root {
          display: block;
        }

        .easy-editor-direct-root .app-shell,
        .easy-editor-direct-root .workspace,
        .easy-editor-direct-root .workspace--editor-only,
        .easy-editor-direct-root .editor-pane,
        .easy-editor-direct-root .page-frame,
        .easy-editor-direct-root .editor-shell {
          min-height: 0 !important;
        }

        .easy-editor-direct-root .app-shell {
          min-height: 0 !important;
          padding: 0 !important;
        }

        .easy-editor-direct-root .page-frame {
          max-width: none !important;
          margin: 0 !important;
        }

        .easy-editor-direct-root .editor-shell {
          border: 0 !important;
          border-radius: 0 !important;
          box-shadow: none !important;
        }

        .easy-editor-direct-root .editor {
          min-height: ${editorMinHeight} !important;
        }
      </style>
      <div class="easy-editor-root-page easy-editor-direct-root">${templateMarkup}</div>
    `;

    record.target.replaceChildren(mountShell);
    record.target.style.width = width;
    record.target.style.maxWidth = "100%";
    record.target.style.marginInline = "auto";
    record.mountShell = mountShell;
    record.shadowRoot = shadowRoot;
    record.runtimeBridge = createDirectRuntimeBridge(record, shadowRoot, mountShell);

    initializeEasyEditorRuntime(record.runtimeBridge.document, record.runtimeBridge.window);
  }

  function createAggregatedPayload(records) {
    const payloads = records
      .map((record) => record.lastPayload)
      .filter(Boolean);

    return {
      savedAt: new Date().toISOString(),
      editors: Object.fromEntries(
        payloads.map((payload) => [payload.editorId || payload.instanceId || "", payload.editor || {}]),
      ),
    };
  }

  function dispatchSharedControlEvent(controller, eventName, detail) {
    controller.button.dispatchEvent(
      new CustomEvent(eventName, {
        detail,
      }),
    );
  }

  function getOrCreateSharedController(kind, buttonTarget) {
    const button = resolveButtonTarget(buttonTarget);
    if (!button) return null;

    const registry = sharedControlRegistry[kind];
    if (registry.has(button)) {
      return registry.get(button);
    }

    const controller = {
      kind,
      button,
      records: new Set(),
      activeBatch: null,
      handler: null,
    };

    controller.handler = (event) => {
      event.preventDefault();
      const activeRecords = Array.from(controller.records).filter((record) => instances.has(record.instanceId));
      if (!activeRecords.length) return;

      if (kind === "cancel") {
        const shouldCancel = window.confirm(getEasyEditorMessage(getBatchLang(activeRecords), "host.linkedCancelConfirm"));
        if (!shouldCancel) return;

        const batchId = nextBatchId("cancel");
        controller.activeBatch = {
          id: batchId,
          pending: new Set(activeRecords.map((record) => record.instanceId)),
          results: new Map(),
        };
        activeRecords.forEach((record) => {
          sendCommand(record, "cancel", { batchId, skipConfirm: true });
        });
        return;
      }

      const batchId = nextBatchId("save");
      controller.activeBatch = {
        id: batchId,
        pending: new Set(activeRecords.map((record) => record.instanceId)),
        results: new Map(),
      };
      activeRecords.forEach((record) => {
        sendCommand(record, "save", { batchId, openPreview: false });
      });
    };

    button.addEventListener("click", controller.handler);
    registry.set(button, controller);
    return controller;
  }

  function attachRecordToSharedControl(record, kind, buttonTarget) {
    const controller = getOrCreateSharedController(kind, buttonTarget);
    if (!controller) return;

    controller.records.add(record);
    controller.button.dataset.easyEditorControl = kind;

    record.unbinders.push(() => {
      controller.records.delete(record);
      if (controller.records.size) return;
      controller.button.removeEventListener("click", controller.handler);
      sharedControlRegistry[kind].delete(controller.button);
    });
  }

  function resolveAssociatedForm(target, options = {}) {
    if (options.bindToForm === false) {
      return null;
    }

    const explicitForm = resolveElement(options.form || options.formId || options.formTarget);
    if (explicitForm instanceof HTMLFormElement) {
      return explicitForm;
    }

    const nearestForm = target?.closest?.("form");
    return nearestForm instanceof HTMLFormElement ? nearestForm : null;
  }

  function buildFormFieldNames(options, editorId) {
    const fieldOptions = options.formFields || options.formFieldNames || {};
    return {
      html: String(fieldOptions.html || `${editorId}[html]`),
      text: String(fieldOptions.text || `${editorId}[text]`),
    };
  }

  function createHiddenField(name) {
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = name;
    return input;
  }

  function ensureFormFields(record) {
    if (!record.form || record.formFieldElements) {
      return;
    }

    const fieldContainer = document.createElement("div");
    fieldContainer.hidden = true;
    fieldContainer.dataset.easyEditorFields = record.instanceId;

    const htmlField = createHiddenField(record.formFieldNames.html);
    const textField = createHiddenField(record.formFieldNames.text);

    fieldContainer.append(htmlField, textField);
    record.form.appendChild(fieldContainer);

    record.formFieldContainer = fieldContainer;
    record.formFieldElements = {
      html: htmlField,
      text: textField,
    };

    record.unbinders.push(() => {
      if (record.formFieldContainer?.isConnected) {
        record.formFieldContainer.remove();
      }
      record.formFieldContainer = null;
      record.formFieldElements = null;
    });
  }

  function syncRecordFormFields(record, payload = null) {
    if (!record.formFieldElements) {
      return;
    }

    const editorPayload = payload?.editor || {};
    record.formFieldElements.html.value = String(editorPayload.html || "");
    record.formFieldElements.text.value = String(editorPayload.text || "");
  }

  function resolveSubmitterForForm(form, submitter) {
    if (!submitter || submitter.form !== form) {
      return null;
    }

    if (submitter instanceof HTMLButtonElement) {
      return submitter.type === "submit" || !submitter.type ? submitter : null;
    }

    if (submitter instanceof HTMLInputElement) {
      return submitter.type === "submit" || submitter.type === "image" ? submitter : null;
    }

    return null;
  }

  function requestBoundFormSubmit(form, submitter = null) {
    if (!(form instanceof HTMLFormElement)) {
      return;
    }

    const controller = formRegistry.get(form);
    if (controller) {
      controller.bypassSubmitOnce = true;
    }

    const resolvedSubmitter = resolveSubmitterForForm(form, submitter);
    if (typeof form.requestSubmit === "function") {
      if (resolvedSubmitter) {
        form.requestSubmit(resolvedSubmitter);
      } else {
        form.requestSubmit();
      }
      return;
    }

    HTMLFormElement.prototype.submit.call(form);
  }

  function getOrCreateFormController(form) {
    if (formRegistry.has(form)) {
      return formRegistry.get(form);
    }

    const controller = {
      form,
      records: new Set(),
      pendingSubmission: null,
      bypassSubmitOnce: false,
      handler: null,
    };

    controller.handler = (event) => {
      if (controller.bypassSubmitOnce) {
        controller.bypassSubmitOnce = false;
        return;
      }

      const activeRecords = Array.from(controller.records).filter((record) => instances.has(record.instanceId));
      if (!activeRecords.length) {
        return;
      }

      event.preventDefault();
      const batchId = nextBatchId("form-save");
      controller.pendingSubmission = {
        id: batchId,
        pending: new Set(activeRecords.map((record) => record.instanceId)),
        submitter: event.submitter || null,
      };

      activeRecords.forEach((record) => {
        sendCommand(record, "save", { batchId, openPreview: false });
      });
    };

    form.addEventListener("submit", controller.handler);
    formRegistry.set(form, controller);
    return controller;
  }

  function attachRecordToForm(record, form) {
    if (!(form instanceof HTMLFormElement)) {
      return;
    }

    ensureFormFields(record);

    const controller = getOrCreateFormController(form);
    controller.records.add(record);
    record.formController = controller;

    record.unbinders.push(() => {
      controller.records.delete(record);
      if (controller.records.size) {
        return;
      }

      controller.form.removeEventListener("submit", controller.handler);
      formRegistry.delete(controller.form);
    });
  }

  function maybeSubmitSharedSaveForm(controller, records) {
    const forms = Array.from(new Set(records.map((record) => record.form).filter(Boolean)));
    if (forms.length !== 1) {
      return;
    }

    const [form] = forms;
    if (!(form instanceof HTMLFormElement) || controller.button.form !== form) {
      return;
    }

    requestBoundFormSubmit(form, controller.button);
  }

  function serializeRuntimeConfig(record) {
    return {
      instanceId: record.instanceId,
      editorId: record.editorId,
      lang: record.lang,
      saveButtonId: record.saveButtonId,
      cancelButtonId: record.cancelButtonId,
      previewOnSave: record.previewOnSave,
      upload: record.upload,
      editorSettings: record.editorSettings || createEditorSettingsSnapshot({}),
    };
  }

  function dispatchHostEvent(record, name, payload) {
    const detail = {
      instanceId: record.instanceId,
      editorId: record.editorId,
      payload,
      api: record.api,
    };
    record.target.dispatchEvent(new CustomEvent(name, { detail }));
  }

  function dispatchToRuntime(record, type, payload = {}) {
    const runtimeMessage = {
      source: GLOBAL_NAME,
      type,
      ...payload,
    };

    if (type !== "configure") {
      runtimeMessage.instanceId = record.instanceId;
    }

    if (record?.runtimeBridge?.dispatchMessage) {
      record.runtimeBridge.dispatchMessage(runtimeMessage);
      return true;
    }
    return false;
  }

  function flushPendingCommands(record) {
    if (!record.ready || !record.pendingCommands.length) {
      return;
    }

    record.pendingCommands.splice(0).forEach((command) => {
      dispatchToRuntime(record, "command", command);
    });
  }

  function sendCommand(record, command, payload = {}) {
    const commandPayload = { command, payload };

    if (!record.ready) {
      record.pendingCommands.push(commandPayload);
      return false;
    }

    return dispatchToRuntime(record, "command", commandPayload);
  }

  function createEmptyEditorPayload(record) {
    return {
      savedAt: new Date().toISOString(),
      editorId: record.editorId,
      editor: {
        html: "",
        text: "",
        characters: 0,
      },
    };
  }

  function requestCurrentEditorPayload(record) {
    if (!record.ready) {
      return record.lastPayload || createEmptyEditorPayload(record);
    }

    const previousPayload = record.lastPayload;
    dispatchToRuntime(record, "command", {
      command: "get-payload",
      payload: {},
    });

    return record.lastPayload || previousPayload || createEmptyEditorPayload(record);
  }

  function getRecordLang(record) {
    return normalizeEasyEditorLang(record?.lang);
  }

  function getBatchLang(records = []) {
    return normalizeEasyEditorLang(records.find((record) => record?.lang)?.lang);
  }

  function bindIndividualControlButton(record, kind, buttonTarget) {
    const button = resolveButtonTarget(buttonTarget);
    if (!button) return;

    const handler = (event) => {
      event.preventDefault();
      if (kind === "cancel") {
        sendCommand(record, kind, { skipConfirm: false });
        return;
      }

      if (button.form && record.formController && button.form === record.formController.form) {
        const batchId = nextBatchId("form-save");
        record.formController.pendingSubmission = {
          id: batchId,
          pending: new Set([record.instanceId]),
          submitter: button,
        };
        sendCommand(record, kind, { batchId, openPreview: false });
        return;
      }

      sendCommand(record, kind, { openPreview: true });
    };

    button.addEventListener("click", handler);
    button.dataset.easyEditorControl = kind;
    button.dataset.easyEditorInstance = record.instanceId;
    record.unbinders.push(() => button.removeEventListener("click", handler));
  }

  function createPublicApi(record) {
    if (record.api) {
      return record.api;
    }

    record.api = {
      id: record.instanceId,
      editorId: record.editorId,
      get root() {
        return record.mountShell || null;
      },
      target: record.target,
      save() {
        sendCommand(record, "save");
      },
      syncToForm() {
        sendCommand(record, "save", { openPreview: false });
        return record.lastPayload;
      },
      cancel() {
        sendCommand(record, "cancel");
      },
      focus() {
        sendCommand(record, "focus");
      },
      getHTML() {
        const payload = requestCurrentEditorPayload(record);
        return String(payload?.editor?.html || "");
      },
      getText() {
        const payload = requestCurrentEditorPayload(record);
        return String(payload?.editor?.text || "");
      },
      getPayload() {
        const payload = requestCurrentEditorPayload(record);
        return {
          html: String(payload?.editor?.html || ""),
          text: String(payload?.editor?.text || ""),
        };
      },
      setHTML(html) {
        sendCommand(record, "set-html", {
          html: typeof html === "string" ? html : String(html ?? ""),
        });
        if (record.ready) {
          requestCurrentEditorPayload(record);
        }
      },
      clear() {
        sendCommand(record, "clear");
        if (record.ready) {
          requestCurrentEditorPayload(record);
        }
      },
      getLastPayload() {
        return record.lastPayload;
      },
      destroy() {
        record.unbinders.forEach((unbind) => unbind());
        record.unbinders = [];
        instances.delete(record.instanceId);
        if (record.target) {
          record.target.replaceChildren();
          record.target.style.width = "";
          record.target.style.maxWidth = "";
          record.target.style.marginInline = "";
        }
        delete record.target.dataset.easyEditorMounted;
        delete record.target.dataset.easyEditorInstanceId;
      },
    };

    return record.api;
  }

  function mount(targetOrId, options = {}) {
    const target = resolveElement(targetOrId || options.target || options.targetId);
    if (!target) {
      throw new Error(`${GLOBAL_NAME}: target element not found.`);
    }

    const existingInstanceId = target.dataset.easyEditorInstanceId;
    if (existingInstanceId && instances.has(existingInstanceId)) {
      instances.get(existingInstanceId).api.destroy();
    }

    const instanceId = String(options.instanceId || options.id || nextInstanceId());
    const editorId = String(options.editorId || target.id || instanceId);
    target.dataset.easyEditorMounted = "true";
    target.dataset.easyEditorInstanceId = instanceId;

    const record = {
      instanceId,
      editorId,
      lang: normalizeEasyEditorLang(options.lang),
      mountShell: null,
      shadowRoot: null,
      runtimeBridge: null,
      form: resolveAssociatedForm(target, options),
      formController: null,
      formFieldNames: buildFormFieldNames(options, editorId),
      formFieldContainer: null,
      formFieldElements: null,
      target,
      ready: false,
      pendingCommands: [],
      lastPayload: null,
      saveButtonId: String(getControlId(options, "save") || ""),
      cancelButtonId: String(getControlId(options, "cancel") || ""),
      sharedSaveButtonId: String(options.sharedSaveButtonId || options.sharedButtons?.save || options.sharedButtonIds?.save || ""),
      sharedCancelButtonId: String(options.sharedCancelButtonId || options.sharedButtons?.cancel || options.sharedButtonIds?.cancel || ""),
      previewOnSave: toBoolean(options.previewOnSave, !options.onSave),
      upload: normalizeUploadConfig(options.upload),
      onSave: typeof options.onSave === "function" ? options.onSave : null,
      onCancel: typeof options.onCancel === "function" ? options.onCancel : null,
      onReady: typeof options.onReady === "function" ? options.onReady : null,
      unbinders: [],
      api: null,
      editorSettings: createEditorSettingsSnapshot(options.editorSettings || options.settings || {}),
    };

    instances.set(instanceId, record);
    bindIndividualControlButton(record, "save", record.saveButtonId);
    bindIndividualControlButton(record, "cancel", record.cancelButtonId);
    attachRecordToSharedControl(record, "save", record.sharedSaveButtonId);
    attachRecordToSharedControl(record, "cancel", record.sharedCancelButtonId);
    attachRecordToForm(record, record.form);
    syncRecordFormFields(record);

    initializeDirectMount(record, options).catch((error) => {
      console.error(`${GLOBAL_NAME}: failed to mount editor`, error);
      target.innerHTML = `<div style="padding:16px;border:1px solid #fecaca;border-radius:6px;background:#fff8f5;color:#9f1239;">${escapeHtml(getEasyEditorMessage(record.lang, "host.mountError"))}</div>`;
    });

    return createPublicApi(record);
  }

  function processRecordMessage(record, data) {
    if (data.type === "ready") {
      record.ready = true;
      dispatchToRuntime(record, "configure", { config: serializeRuntimeConfig(record) });
      flushPendingCommands(record);
      record.onReady?.(record.api || createPublicApi(record));
      dispatchHostEvent(record, "easy-editor-ready");
      return;
    }

    if (data.type === "resize") {
      return;
    }

    if (data.type === "save") {
      record.lastPayload = data.payload || null;
      syncRecordFormFields(record, record.lastPayload);
      record.onSave?.(record.lastPayload, record.api || createPublicApi(record));
      dispatchHostEvent(record, "easy-editor-save", record.lastPayload);

      if (data.batchId) {
        sharedControlRegistry.save.forEach((controller) => {
          if (controller.activeBatch?.id !== data.batchId) return;
          controller.activeBatch.results.set(record.instanceId, record.lastPayload);
          controller.activeBatch.pending.delete(record.instanceId);

          if (controller.activeBatch.pending.size === 0) {
            const records = Array.from(controller.records).filter((entry) =>
              controller.activeBatch.results.has(entry.instanceId),
            );
            const aggregatedPayload = createAggregatedPayload(records);
            dispatchSharedControlEvent(controller, "easy-editor-save-all", aggregatedPayload);
            maybeSubmitSharedSaveForm(controller, records);
            controller.activeBatch = null;
          }
        });

        const pendingSubmission = record.formController?.pendingSubmission;
        if (pendingSubmission?.id === data.batchId) {
          pendingSubmission.pending.delete(record.instanceId);
          if (pendingSubmission.pending.size === 0) {
            const submitter = pendingSubmission.submitter;
            const form = record.formController.form;
            record.formController.pendingSubmission = null;
            requestBoundFormSubmit(form, submitter);
          }
        }
      }
      return;
    }

    if (data.type === "payload") {
      record.lastPayload = data.payload || createEmptyEditorPayload(record);
      syncRecordFormFields(record, record.lastPayload);
      return;
    }

    if (data.type === "cancel") {
      record.lastPayload = null;
      syncRecordFormFields(record, null);
      record.onCancel?.(data.payload || null, record.api || createPublicApi(record));
      dispatchHostEvent(record, "easy-editor-cancel", data.payload || null);

      if (data.batchId) {
        sharedControlRegistry.cancel.forEach((controller) => {
          if (controller.activeBatch?.id !== data.batchId) return;
          controller.activeBatch.results.set(record.instanceId, data.payload || null);
          controller.activeBatch.pending.delete(record.instanceId);

          if (controller.activeBatch.pending.size === 0) {
            dispatchSharedControlEvent(controller, "easy-editor-cancel-all", {
              cancelledAt: new Date().toISOString(),
              editorIds: Array.from(controller.activeBatch.results.values())
                .map((payload) => payload?.editorId)
                .filter(Boolean),
            });
            controller.activeBatch = null;
          }
        });
      }
    }
  }

  const api = {
    mount,
    getInstance(instanceId) {
      return instances.get(instanceId)?.api || null;
    },
    getInstances() {
      return Array.from(instances.values()).map((record) => record.api || createPublicApi(record));
    },
    saveAll() {
      const records = Array.from(instances.values());
      if (!records.length) return false;

      const batchId = nextBatchId("save");
      records.forEach((record) => {
        sendCommand(record, "save", { batchId, openPreview: false });
      });
      return true;
    },
    cancelAll() {
      const records = Array.from(instances.values());
      if (!records.length) return false;

      const shouldCancel = window.confirm(getEasyEditorMessage(getBatchLang(records), "host.linkedCancelConfirm"));
      if (!shouldCancel) return false;

      const batchId = nextBatchId("cancel");
      records.forEach((record) => {
        sendCommand(record, "cancel", { batchId, skipConfirm: true });
      });
      return true;
    },
  };

  window[GLOBAL_NAME] = api;
  window.EasyEditor = api;

  const currentScript = document.currentScript;
  if (currentScript?.dataset?.target) {
    mount(currentScript.dataset.target, {
      height: currentScript.dataset.height,
      width: currentScript.dataset.width,
      lang: currentScript.dataset.lang,
      scriptSrc: currentScript.src,
      title: currentScript.dataset.title,
      formId: currentScript.dataset.formId,
      editorId: currentScript.dataset.editorId,
      saveButtonId: currentScript.dataset.saveButtonId,
      cancelButtonId: currentScript.dataset.cancelButtonId,
      previewOnSave: currentScript.dataset.previewOnSave,
      sharedSaveButtonId: currentScript.dataset.sharedSaveButtonId,
      sharedCancelButtonId: currentScript.dataset.sharedCancelButtonId,
    });
  }
})();

/* easyEditor 런타임: 동일 블록 내 중복 `function` 선언은 tools/dedupe-function-declarations.cjs 로 정리(마지막 선언 유지). */
function initializeEasyEditorRuntime(runtimeDocument = document, runtimeWindow = window) {
    const document = runtimeDocument;
    const window = runtimeWindow;
    const EASY_EDITOR_MESSAGE_SOURCE = "easyEditor";
    const EASY_EDITOR_QUERY = new URLSearchParams(window.location.search);
    const EASY_EDITOR_INSTANCE_ID = EASY_EDITOR_QUERY.get("easyEditorInstance") || `easy-editor-${Date.now()}`;
    
    const easyEditorRuntimeConfig = {
      instanceId: EASY_EDITOR_INSTANCE_ID,
      editorId: EASY_EDITOR_INSTANCE_ID,
      lang: DEFAULT_LANG,
      saveButtonId: "",
      cancelButtonId: "",
      previewOnSave: true,
      upload: {
        image: null,
        video: null,
        file: null,
      },
      editorSettings: createEditorSettingsSnapshot({}),
    };
    
    const editor = document.querySelector("#editor");
    const selectionStatus = document.querySelector("#selectionStatus");
    const statsStatus = document.querySelector("#statsStatus");
    const previewDrawer = document.querySelector("#previewDrawer");
    const htmlPreview = document.querySelector("#htmlPreview");
    const copyHtmlButton = document.querySelector("#copyHtmlButton");
    const cancelEditorButton = document.querySelector("#cancelEditorButton");
    const saveEditorButton = document.querySelector("#saveEditorButton");
    const topbar = document.querySelector(".topbar");
    const modalBackdrop = document.querySelector("#modalBackdrop");
    const modalTitle = document.querySelector("#modalTitle");
    const modalDescription = document.querySelector("#modalDescription");
    const modalForm = document.querySelector("#modalForm");
    const helpTemplate = document.querySelector("#helpTemplate");
    const fontFamilySelect = document.querySelector("#fontFamilySelect");
    const fontSizeSelect = document.querySelector("#fontSizeSelect");
    const textColorInput = document.querySelector("#textColorInput");
    const highlightColorInput = document.querySelector("#highlightColorInput");
    const textColorChip = document.querySelector(".color-chip--text");
    const highlightColorChip = document.querySelector(".color-chip--highlight");
    const colorPopover = document.querySelector("#colorPopover");
    const colorPopoverTitle = document.querySelector("#colorPopoverTitle");
    const colorPopoverClearButton = document.querySelector("#colorPopoverClearButton");
    const colorPopoverCancelButton = document.querySelector("#colorPopoverCancelButton");
    const colorPopoverApplyButton = document.querySelector("#colorPopoverApplyButton");
    const colorPopoverCanvas = document.querySelector("#colorPopoverCanvas");
    const colorPopoverHue = document.querySelector("#colorPopoverHue");
    const colorPopoverSwatch = document.querySelector("#colorPopoverSwatch");
    const colorPopoverRgbInput = document.querySelector("#colorPopoverRgbInput");
    const colorPopoverHexInput = document.querySelector("#colorPopoverHexInput");
    const tableContextToolbar = document.querySelector("#tableContextToolbar");
    const imageContextToolbar = document.querySelector("#imageContextToolbar");
    const videoContextToolbar = document.querySelector("#videoContextToolbar");
    const fileContextToolbar = document.querySelector("#fileContextToolbar");
    const tableCellStyleButton = document.querySelector('[data-table-action="cell-style"]');
    
    let savedRange = null;
    let blockSerial = 0;
    let activeColorPopover = null;
    let activeTableCell = null;
    let editingTableCell = null;
    let activeImageBlock = null;
    let activeVideoBlock = null;
    let activeFileBlock = null;
    let tableResizeState = null;
    let selectedTableCells = [];
    let tableCellDragState = null;
    let tableTextSelectionState = null;
    let hasManualTableSelection = false;
    let suppressEditorAutoCaret = false;
    let suppressTableSelectionSyncUntil = 0;
    let ignoreNextTableClickAfterDrag = false;

    function getRuntimeLang() {
      return normalizeEasyEditorLang(easyEditorRuntimeConfig.lang);
    }

    function t(path, params = {}) {
      return getEasyEditorMessage(getRuntimeLang(), path, params);
    }

    function setTextContent(selector, value) {
      const element = document.querySelector(selector);
      if (element) {
        element.textContent = value;
      }
    }

    function setAttributeValue(selector, attribute, value) {
      const element = document.querySelector(selector);
      if (element) {
        element.setAttribute(attribute, value);
      }
    }

    function applyRuntimeLocale() {
      setAttributeValue(".editor-shell", "aria-label", t("toolbar.editorAria"));

      [
        ["[data-insert=\"image\"]", "toolbar.image"],
        ["[data-insert=\"video\"]", "toolbar.video"],
        ["[data-insert=\"file\"]", "toolbar.file"],
        ["[data-insert=\"link\"]", "toolbar.link"],
        ["[data-insert=\"quote\"]", "toolbar.quote"],
        ["[data-insert=\"table\"]", "toolbar.table"],
        ["[data-insert=\"divider\"]", "toolbar.divider"],
      ].forEach(([selector, key]) => {
        const button = document.querySelector(selector);
        if (!button) return;
        const label = t(key);
        button.title = label;
        button.querySelector("span:last-child")?.replaceChildren(document.createTextNode(label));
      });

      [
        ["#fontFamilySelect", "aria-label", "toolbar.fontFamily"],
        ["#fontSizeSelect", "aria-label", "toolbar.fontSize"],
        ["#textColorInput", "aria-label", "toolbar.textColorInput"],
        ["#highlightColorInput", "aria-label", "toolbar.backgroundColorInput"],
        ["#colorPopoverCanvas", "aria-label", "color.pickerBox"],
        ["#colorPopoverHue", "aria-label", "color.hueSlider"],
        ["#colorPopoverRgbInput", "aria-label", "color.rgbAria"],
        ["#colorPopoverHexInput", "aria-label", "color.hexAria"],
        ["#editor", "data-placeholder", "toolbar.placeholder"],
        ["#editor", "aria-label", "toolbar.editorBody"],
        [".status-bar__brand", "aria-label", "toolbar.brandAria"],
      ].forEach(([selector, attribute, key]) => {
        setAttributeValue(selector, attribute, t(key));
      });

      [
        ["[data-command=\"bold\"]", "toolbar.bold"],
        ["[data-command=\"italic\"]", "toolbar.italic"],
        ["[data-command=\"underline\"]", "toolbar.underline"],
        ["[data-command=\"strikeThrough\"]", "toolbar.strike"],
        ["[data-color-trigger=\"foreColor\"]", "toolbar.textColor"],
        ["[data-color-trigger=\"hiliteColor\"]", "toolbar.backgroundColor"],
        ["[data-link-action=\"unlink\"]", "toolbar.unlink"],
        ["[data-command=\"justifyLeft\"]", "toolbar.alignLeft"],
        ["[data-command=\"justifyCenter\"]", "toolbar.alignCenter"],
        ["[data-command=\"justifyRight\"]", "toolbar.alignRight"],
        ["[data-command=\"insertUnorderedList\"]", "toolbar.bulletList"],
        ["[data-command=\"insertOrderedList\"]", "toolbar.orderedList"],
        ["[data-command=\"outdent\"]", "toolbar.outdent"],
        ["[data-command=\"indent\"]", "toolbar.indent"],
        ["[data-command=\"subscript\"]", "toolbar.subscript"],
        ["[data-command=\"superscript\"]", "toolbar.superscript"],
        ["[data-command=\"removeFormat\"]", "toolbar.removeFormat"],
      ].forEach(([selector, key]) => {
        setAttributeValue(selector, "title", t(key));
      });

      setTextContent("#colorPopoverTitle", t("color.textColor"));
      document.querySelector('label[for=\"colorPopoverRgbInput\"]')?.replaceChildren(document.createTextNode(t("color.rgbLabel")));
      document.querySelector('label[for=\"colorPopoverHexInput\"]')?.replaceChildren(document.createTextNode(t("color.hexLabel")));
      setTextContent("#colorPopoverClearButton", t("color.clearBackground"));
      setTextContent("#colorPopoverCancelButton", t("common.cancel"));
      setTextContent("#colorPopoverApplyButton", t("common.apply"));
      setTextContent("#selectionStatus", t("status.paragraphReady"));
      setTextContent(".preview-drawer__header strong", t("toolbar.previewTitle"));
      setTextContent(".preview-drawer__header p", t("toolbar.previewDescription"));
      if (copyHtmlButton) {
        copyHtmlButton.textContent = t("toolbar.copy");
      }
      setTextContent('#imageContextToolbar [data-image-action=\"edit\"]', t("toolbar.imageSettings"));
      setTextContent('#videoContextToolbar [data-video-action=\"edit\"]', t("toolbar.videoSettings"));
      setTextContent('#fileContextToolbar [data-file-action=\"remove\"]', t("toolbar.fileRemove"));

      if (helpTemplate) {
        helpTemplate.innerHTML = `
          <div class="help-sheet">
            <h3>${escapeHtml(t("toolbar.helpTitle"))}</h3>
            <ul>
              <li>${escapeHtml(t("toolbar.helpItem1"))}</li>
              <li>${escapeHtml(t("toolbar.helpItem2"))}</li>
              <li>${escapeHtml(t("toolbar.helpItem3"))}</li>
              <li>${escapeHtml(t("toolbar.helpItem4"))}</li>
            </ul>
          </div>
        `;
      }
    }
    
    try {
      document.execCommand("styleWithCSS", false, true);
      document.execCommand("defaultParagraphSeparator", false, "p");
    } catch (error) {
      console.warn("execCommand initialization skipped", error);
    }

    function getResolvedTypographyFonts() {
      const typo = easyEditorRuntimeConfig.editorSettings.typography;
      const fonts = typo.fonts || [];
      if (typo.includeWebFonts) {
        return fonts;
      }
      return fonts.filter((font) => font.source !== "import");
    }

    function rebuildTypographySelects() {
      if (!fontFamilySelect || !fontSizeSelect) {
        return;
      }

      const typo = easyEditorRuntimeConfig.editorSettings.typography;
      const fonts = getResolvedTypographyFonts();
      const sizes = typo.fontSizes || DEFAULT_EDITOR_SETTINGS.typography.fontSizes;
      const effectiveDefaultFontId = fonts.some((font) => font.id === typo.defaultFontId)
        ? typo.defaultFontId
        : fonts[0]?.id;

      fontFamilySelect.innerHTML = "";
      fonts.forEach((font) => {
        const option = document.createElement("option");
        option.value = font.id;
        option.textContent = getEasyEditorLocalizedLabel(font, getRuntimeLang());
        if (font.id === effectiveDefaultFontId) {
          option.selected = true;
        }
        fontFamilySelect.appendChild(option);
      });

      fontSizeSelect.innerHTML = "";
      sizes.forEach((size) => {
        const option = document.createElement("option");
        option.value = size.id;
        option.textContent = getEasyEditorLocalizedLabel(size, getRuntimeLang());
        if (size.id === typo.defaultSizeId) {
          option.selected = true;
        }
        fontSizeSelect.appendChild(option);
      });
    }

    function injectTypographyWebFonts() {
      const typo = easyEditorRuntimeConfig.editorSettings.typography;
      if (!typo.includeWebFonts || !editor) {
        return;
      }

      const root = editor.getRootNode();
      if (!(root instanceof ShadowRoot)) {
        return;
      }

      (typo.fonts || []).forEach((font) => {
        if (font.source !== "import" || !font.importUrl) {
          return;
        }

        const href = font.importUrl;
        if (root.querySelector(`link[data-ee-font-import="${href.replace(/"/g, "\\\"")}"]`)) {
          return;
        }

        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = href;
        link.dataset.eeFontImport = href;
        root.insertBefore(link, root.firstChild);
      });
    }
    
    const iconSvgMap = {
      "icon-image": `
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="2"></rect>
          <circle cx="8.5" cy="9" r="1.5"></circle>
          <path d="M21 16l-5.2-5.2a1.5 1.5 0 0 0-2.1 0L6 18"></path>
        </svg>
      `,
      "icon-video": `
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="6" width="13" height="12" rx="2"></rect>
          <path d="M16 10.5l5-3v9l-5-3z"></path>
        </svg>
      `,
      "icon-quote": `
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M10 8H7a3 3 0 0 0-3 3v5h5v-5H6.5"></path>
          <path d="M20 8h-3a3 3 0 0 0-3 3v5h5v-5h-2.5"></path>
        </svg>
      `,
      "icon-divider": `
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 8h16"></path>
          <path d="M7 12h10"></path>
          <path d="M4 16h16"></path>
        </svg>
      `,
      "icon-link": `
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M10 13a5 5 0 0 1 0-7l1.5-1.5a5 5 0 0 1 7 7L17 13"></path>
          <path d="M14 11a5 5 0 0 1 0 7L12.5 19.5a5 5 0 0 1-7-7L7 11"></path>
        </svg>
      `,
      "icon-link-off": `
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 15l-1.5 1.5a5 5 0 0 1-7-7L2 8"></path>
          <path d="M15 9l1.5-1.5a5 5 0 1 1 7 7L22 16"></path>
          <path d="M8 12h2"></path>
          <path d="M14 12h2"></path>
          <path d="M4 20L20 4"></path>
        </svg>
      `,
      "icon-file": `
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"></path>
          <path d="M14 3v5h5"></path>
        </svg>
      `,
      "icon-code": `
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M8 8l-4 4 4 4"></path>
          <path d="M16 8l4 4-4 4"></path>
          <path d="M14 4l-4 16"></path>
        </svg>
      `,
      "icon-table": `
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="2"></rect>
          <path d="M3 10h18"></path>
          <path d="M3 15h18"></path>
          <path d="M9 4v16"></path>
          <path d="M15 4v16"></path>
        </svg>
      `,
      "icon-align-left": `
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 7h13"></path>
          <path d="M4 12h17"></path>
          <path d="M4 17h11"></path>
        </svg>
      `,
      "icon-align-center": `
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 7h12"></path>
          <path d="M4 12h16"></path>
          <path d="M7 17h10"></path>
        </svg>
      `,
      "icon-align-right": `
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7 7h13"></path>
          <path d="M3 12h17"></path>
          <path d="M9 17h11"></path>
        </svg>
      `,
      "icon-list-bullet": `
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="5" cy="7" r="1"></circle>
          <circle cx="5" cy="12" r="1"></circle>
          <circle cx="5" cy="17" r="1"></circle>
          <path d="M9 7h10"></path>
          <path d="M9 12h10"></path>
          <path d="M9 17h10"></path>
        </svg>
      `,
      "icon-list-number": `
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 7h2V5"></path>
          <path d="M6 7V11"></path>
          <path d="M4 15h2a1 1 0 0 1 0 2H4l2 2"></path>
          <path d="M10 7h10"></path>
          <path d="M10 12h10"></path>
          <path d="M10 17h10"></path>
        </svg>
      `,
      "icon-outdent": `
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M10 7h10"></path>
          <path d="M10 12h10"></path>
          <path d="M10 17h10"></path>
          <path d="M7 9l-3 3 3 3"></path>
        </svg>
      `,
      "icon-indent": `
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 7h10"></path>
          <path d="M4 12h10"></path>
          <path d="M4 17h10"></path>
          <path d="M17 9l3 3-3 3"></path>
        </svg>
      `,
      "icon-eraser": `
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7 16l8.5-8.5a2.1 2.1 0 0 1 3 0l1 1a2.1 2.1 0 0 1 0 3L13 18H8z"></path>
          <path d="M4 20h10"></path>
        </svg>
      `,
      "icon-monitor": `
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="4" width="18" height="12" rx="2"></rect>
          <path d="M8 20h8"></path>
          <path d="M12 16v4"></path>
        </svg>
      `,
      "icon-col-add": `
		<svg viewBox="0 0 100 100" >
		  <path d="M18 20H82C85.314 20 88 22.686 88 26V64" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
		  <path d="M12 64V26C12 22.686 14.686 20 18 20" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
		  <path d="M12 70H32" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
		  <path d="M68 70H88" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
		  <circle cx="50" cy="70" r="16" stroke="currentColor" stroke-width="5"/>
		  <path d="M50 62V78" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
		  <path d="M42 70H58" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
		</svg>
      `,
		"icon-row-add": `
			<svg viewBox="0 0 100 100">
			  <path d="M26 12H64C67.314 12 70 14.686 70 18V34" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
			  <path d="M70 66V82C70 85.314 67.314 88 64 88H26C22.686 88 20 85.314 20 82V18C20 14.686 22.686 12 26 12" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
			  <circle cx="76" cy="50" r="16" stroke="currentColor" stroke-width="5"/>
			  <path d="M76 42V58" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
			  <path d="M68 50H84" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
			</svg>
      `,

      "icon-col-del": `
		<svg viewBox="0 0 100 100">
		  <path d="M18 20H82C85.314 20 88 22.686 88 26V64" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
		  <path d="M12 64V26C12 22.686 14.686 20 18 20" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
		  <path d="M12 70H32" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
		  <path d="M68 70H88" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
		  <circle cx="50" cy="70" r="16" stroke="currentColor" stroke-width="5"/>
		  <path d="M42 70H58" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
		</svg>
      `,
		"icon-row-del": `
			<svg viewBox="0 0 100 100" >
			  <path d="M26 12H64C67.314 12 70 14.686 70 18V34" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
			  <path d="M70 66V82C70 85.314 67.314 88 64 88H26C22.686 88 20 85.314 20 82V18C20 14.686 22.686 12 26 12" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
			  <circle cx="76" cy="50" r="16" stroke="currentColor" stroke-width="5"/>
			  <path d="M68 50H84" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
			</svg>
      `,

      "icon-cell-merge": `
		<svg viewBox="0 0 100 100">
		  <rect x="12" y="12" width="76" height="22" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/>
		  <rect x="12" y="42" width="76" height="42" rx="1" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 9"/>
		  <path d="M50 42V84" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 9"/>
		  <path d="M12 63H88" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 9"/>
		</svg>
      `,
		"icon-cell-division": `
			<svg viewBox="0 0 100 100">
			  <path d="M38 20H24C17.373 20 12 25.373 12 32V68C12 74.627 17.373 80 24 80H38" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
			  <path d="M62 20H76C82.627 20 88 25.373 88 32V68C88 74.627 82.627 80 76 80H62" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
			  <path d="M50 20V80" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-dasharray="5 8"/>
			  <path d="M42 50H20" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
			  <path d="M28 42L20 50L28 58" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
			  <path d="M58 50H80" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
			  <path d="M72 42L80 50L72 58" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
			</svg>
      `,
    };
    
    function injectIcons() {
      Object.entries(iconSvgMap).forEach(([className, svg]) => {
        document.querySelectorAll(`.${className}`).forEach((node) => {
          node.innerHTML = svg.trim();
        });
      });
    }
    
    function nextBlockId(prefix = "block") {
      blockSerial += 1;
      return `${prefix}-${Date.now()}-${blockSerial}`;
    }
    
    function escapeHtml(value) {
      return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
    }
    
    function formatBytes(bytes = 0) {
      if (!bytes) return t("upload.file");
      const sizes = ["B", "KB", "MB", "GB"];
      const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), sizes.length - 1);
      const size = bytes / 1024 ** index;
      return `${size.toFixed(size >= 10 || index === 0 ? 0 : 1)} ${sizes[index]}`;
    }

    function normalizeUrlLikeValue(rawValue, allowEmail = false) {
      let value = String(rawValue || "").trim();
      if (!value) {
        return "";
      }

      if (/^www\./i.test(value)) {
        value = `https://${value}`;
      }

      if (allowEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && !/^[a-z][a-z0-9+.-]*:/i.test(value)) {
        value = `mailto:${value}`;
      }

      return value;
    }

    function sanitizeExternalUrl(rawValue, allowedProtocols) {
      const normalizedValue = normalizeUrlLikeValue(rawValue, allowedProtocols.includes("mailto:"));
      if (!normalizedValue) {
        return "";
      }

      try {
        const parsed = new URL(normalizedValue, window.location.href);
        return allowedProtocols.includes(parsed.protocol.toLowerCase()) ? parsed.toString() : "";
      } catch (error) {
        return "";
      }
    }

    function sanitizeLinkUrl(rawValue) {
      return sanitizeExternalUrl(rawValue, ["http:", "https:", "mailto:", "tel:"]);
    }

    function sanitizeAssetUrl(rawValue) {
      return sanitizeExternalUrl(rawValue, ["http:", "https:"]);
    }

    function validateRequiredUrl(rawValue, sanitizer, label) {
      const sanitizedValue = sanitizer(rawValue);
      if (sanitizedValue) {
        return sanitizedValue;
      }

      window.alert(t("upload.invalidFormat", { label }));
      return "";
    }

    function getUploadLabel(kind) {
      if (kind === "image") return t("upload.image");
      if (kind === "video") return t("upload.video");
      return t("upload.file");
    }

    function getUploadHint(kind) {
      const uploadOptions = getUploadOptions(kind);
      if (!uploadOptions?.url) {
        return t("upload.noConfig", { label: getUploadLabel(kind) });
      }

      if (uploadOptions.maxSizeBytes > 0) {
        return t("upload.readyMax", { size: formatBytes(uploadOptions.maxSizeBytes) });
      }

      return t("upload.ready");
    }
    
    function readValueByPath(source, path) {
      if (!path) return undefined;
      return path.split(".").reduce((current, key) => {
        if (current == null) return undefined;
        return current[key];
      }, source);
    }
    
    function cloneSerializableObject(value, fallback = {}) {
      if (!value || typeof value !== "object" || Array.isArray(value)) {
        return fallback;
      }
    
      return { ...value };
    }
    
    function normalizeUploadOptions(options) {
      if (!options || typeof options !== "object" || !options.url) {
        return null;
      }
    
      return {
        url: String(options.url),
        method: String(options.method || "POST").toUpperCase(),
        fieldName: String(options.fieldName || "file"),
        responsePath: String(options.responsePath || "url"),
        namePath: options.namePath ? String(options.namePath) : "",
        sizePath: options.sizePath ? String(options.sizePath) : "",
        headers: cloneSerializableObject(options.headers),
        extraFields: cloneSerializableObject(options.extraFields),
        credentials: String(options.credentials || "same-origin"),
        maxSizeBytes: normalizeMaxSizeBytes(options.maxSizeBytes, options.maxSizeMB),
      };
    }
    
    function applyEasyEditorRuntimeConfig(config = {}) {
      if (config.instanceId) {
        easyEditorRuntimeConfig.instanceId = String(config.instanceId);
      }
    
      easyEditorRuntimeConfig.editorId = String(config.editorId || easyEditorRuntimeConfig.instanceId);
      easyEditorRuntimeConfig.lang = normalizeEasyEditorLang(config.lang || easyEditorRuntimeConfig.lang);
      easyEditorRuntimeConfig.saveButtonId = String(config.saveButtonId || "");
      easyEditorRuntimeConfig.cancelButtonId = String(config.cancelButtonId || "");
      easyEditorRuntimeConfig.previewOnSave = config.previewOnSave !== false;
      easyEditorRuntimeConfig.upload = {
        image: normalizeUploadOptions(config.upload?.image),
        video: normalizeUploadOptions(config.upload?.video),
        file: normalizeUploadOptions(config.upload?.file),
      };

      if (config.editorSettings) {
        easyEditorRuntimeConfig.editorSettings = createEditorSettingsSnapshot(config.editorSettings);
      }

      rebuildTypographySelects();
      injectTypographyWebFonts();
      applyRuntimeLocale();
    
      editor.dataset.editorId = easyEditorRuntimeConfig.editorId;
      editor.dataset.easyEditorInstance = easyEditorRuntimeConfig.instanceId;
    
      if (saveEditorButton) {
        saveEditorButton.id = easyEditorRuntimeConfig.saveButtonId || "saveEditorButton";
      }
    
      if (cancelEditorButton) {
        cancelEditorButton.id = easyEditorRuntimeConfig.cancelButtonId || "cancelEditorButton";
      }
    }
    
    function notifyEasyEditorHost(type, payload = {}) {
      if (window.parent === window) return;
    
      window.parent.postMessage(
        {
          source: EASY_EDITOR_MESSAGE_SOURCE,
          type,
          instanceId: easyEditorRuntimeConfig.instanceId,
          editorId: easyEditorRuntimeConfig.editorId,
          ...payload,
        },
        "*",
      );
    }
    
    function requestEasyEditorConfiguration() {
      notifyEasyEditorHost("ready");
    }
    
    function getUploadOptions(kind) {
      return easyEditorRuntimeConfig.upload?.[kind] || null;
    }
    
    function hasUploadOptions(kind) {
      return Boolean(getUploadOptions(kind)?.url);
    }

    function validateUploadFileSize(kind, file) {
      const uploadOptions = getUploadOptions(kind);
      if (!uploadOptions || !file) {
        return true;
      }

      if (uploadOptions.maxSizeBytes > 0 && file.size > uploadOptions.maxSizeBytes) {
        window.alert(t("upload.tooLarge", {
          label: getUploadLabel(kind),
          size: formatBytes(uploadOptions.maxSizeBytes),
        }));
        return false;
      }

      return true;
    }
    
    async function uploadFileViaAjax(kind, file) {
      const uploadOptions = getUploadOptions(kind);
      if (!uploadOptions || !file) {
        return null;
      }
    
      const formData = new FormData();
      formData.append(uploadOptions.fieldName, file, file.name);
    
      Object.entries(uploadOptions.extraFields || {}).forEach(([key, value]) => {
        formData.append(key, value == null ? "" : String(value));
      });
    
      const response = await fetch(uploadOptions.url, {
        method: uploadOptions.method,
        headers: uploadOptions.headers,
        credentials: uploadOptions.credentials,
        body: formData,
      });
    
      if (!response.ok) {
        throw new Error(`${response.status} ${response.statusText}`.trim());
      }
    
      const contentType = response.headers.get("content-type") || "";
      const responseBody = contentType.includes("application/json")
        ? await response.json()
        : await response.text();
    
      const uploadedUrl = typeof responseBody === "string"
        ? responseBody.trim()
        : readValueByPath(responseBody, uploadOptions.responsePath) || readValueByPath(responseBody, "data.url");

      const sanitizedUrl = sanitizeAssetUrl(uploadedUrl);
      if (!sanitizedUrl) {
        throw new Error("Upload response did not include a file URL.");
      }
    
      const uploadedName = typeof responseBody === "string"
        ? file.name
        : readValueByPath(responseBody, uploadOptions.namePath) || readValueByPath(responseBody, "data.name") || file.name;
    
      const uploadedSize = typeof responseBody === "string"
        ? file.size
        : Number(readValueByPath(responseBody, uploadOptions.sizePath) || readValueByPath(responseBody, "data.size") || file.size);
    
      return {
        url: sanitizedUrl,
        name: uploadedName,
        size: Number.isFinite(uploadedSize) ? uploadedSize : file.size,
        response: responseBody,
      };
    }
    
    function showUploadFailure(kind, error) {
      const label = getUploadLabel(kind);
      const message = error instanceof Error ? error.message : t("upload.unknownError");
      window.alert(t("upload.failed", { label, message }));
    }

    function getEditorSelection() {
      const root = editor?.getRootNode?.();
      if (root && typeof root.getSelection === "function") {
        return root.getSelection();
      }

      return window.getSelection();
    }
    
    function getCurrentRange() {
      const selection = getEditorSelection();
      if (selection && selection.rangeCount > 0) {
        const range = selection.getRangeAt(0);
        if (editor.contains(range.commonAncestorContainer)) {
          return range;
        }
      }
      return savedRange;
    }
    
    function getRangeReferenceNode(range) {
      if (!range) return null;
    
      let node = range.startContainer;
    
      if (node.nodeType === Node.ELEMENT_NODE) {
        const childNodes = node.childNodes;
        if (range.startOffset > 0 && childNodes[range.startOffset - 1]) {
          node = childNodes[range.startOffset - 1];
        } else if (childNodes[range.startOffset]) {
          node = childNodes[range.startOffset];
        }
      }
    
      if (node?.nodeType === Node.TEXT_NODE) {
        return node.parentElement;
      }
    
      if (node?.nodeType === Node.ELEMENT_NODE) {
        if (node.tagName === "BR") {
          return node.parentElement;
        }
    
        return node;
      }
    
      return null;
    }
    
    function saveSelection() {
      const range = getCurrentRange();
      if (range) {
        savedRange = range.cloneRange();
      }
    }

    function preserveEditorSelection() {
      const selection = getEditorSelection();
      if (!selection || !selection.rangeCount) return;

      const range = selection.getRangeAt(0);
      if (!editor.contains(range.commonAncestorContainer)) return;
      savedRange = range.cloneRange();
    }
    
    function restoreSelection() {
      const currentSelection = getEditorSelection();
      if (currentSelection && currentSelection.rangeCount > 0) {
        const currentRange = currentSelection.getRangeAt(0);
        if (editor.contains(currentRange.commonAncestorContainer)) {
          editor.focus();
          return;
        }
      }

      if (!savedRange) {
        editor.focus();
        return;
      }
    
      const selection = getEditorSelection();
      selection.removeAllRanges();
      selection.addRange(savedRange);
      editor.focus();
    }

    /** 모달 직후 등: 에디터 안에 임의 range가 남아 있어도 openModal 시점의 savedRange를 우선 복구 */
    function restoreSelectionForInsertion() {
      if (savedRange) {
        try {
          const anc = savedRange.commonAncestorContainer;
          const el = anc?.nodeType === Node.TEXT_NODE ? anc.parentElement : anc;
          if (el && el.isConnected && editor.contains(anc)) {
            const selection = getEditorSelection();
            selection.removeAllRanges();
            selection.addRange(savedRange.cloneRange());
            editor.focus();
            return;
          }
        } catch {
          /* Range 무효 */
        }
      }
      restoreSelection();
    }
    
    function ensureEditableSurface() {
      if (!editor.innerHTML.trim()) {
        editor.innerHTML = "";
      }
      ensureTrailingEditableParagraph();
    }
    
    function isEmptyParagraph(node) {
      if (!node || node.tagName !== "P") return false;
    
      const textContent = node.textContent.replace(/\u200b/g, "").trim();
      if (textContent) return false;
    
      const normalizedHtml = node.innerHTML.replace(/\s+/g, "").toLowerCase();
      return normalizedHtml === "" || normalizedHtml === "<br>" || normalizedHtml === "&nbsp;";
    }
    
    function isCaretBoundaryBlock(element) {
      if (!element || element.nodeType !== Node.ELEMENT_NODE) return false;
      return element.matches(
        "figure.image-block, .image-gallery, .embed-block, .table-wrap, .attachment-card, blockquote.quote-block, pre.code-block, hr",
      );
    }

    function ensureLeadingEditableParagraph(root = editor) {
      if (!root?.firstElementChild) return;
      const firstElement = root.firstElementChild;
      if (!isCaretBoundaryBlock(firstElement)) return;
      root.insertBefore(createParagraphSpacer(), firstElement);
    }

    function ensureTrailingEditableParagraph() {
      const lastElement = editor.lastElementChild;
    
      if (!lastElement) {
        editor.appendChild(createParagraphSpacer());
        return;
      }
    
      if (lastElement.tagName !== "P") {
        editor.appendChild(createParagraphSpacer());
        return;
      }
    
      if (isEmptyParagraph(lastElement)) {
        lastElement.innerHTML = "<br>";
        return;
      }
    
      editor.appendChild(createParagraphSpacer());
    }

    /** 본문 `<p>`가 아닌 블록(미디어·표 등)끼리 붙어 있으면 캐럿이 사이를 지나가지 못하는 경우가 있어, 편집용 빈 문단을 끼워 넣습니다. */
    function isEditorChromeBlock(el) {
      if (!el || el.nodeType !== Node.ELEMENT_NODE) return false;
      if (el.tagName === "P") return false;
      return el.matches(
        "figure.image-block, .image-gallery, .embed-block, .table-wrap, .attachment-card, blockquote.quote-block, pre.code-block, hr, h1, h2, h3",
      );
    }

    function normalizeAdjacentChromeBlockSpacers(root) {
      if (!root) return;
      let inserted = 0;
      let el = root.firstElementChild;
      while (el) {
        const next = el.nextElementSibling;
        if (next && isEditorChromeBlock(el) && isEditorChromeBlock(next)) {
          el.insertAdjacentElement("afterend", createParagraphSpacer());
          inserted += 1;
          el = el.nextElementSibling;
          continue;
        }
        el = next;
      }
      // #region agent log
      if (inserted > 0) {
        fetch("http://127.0.0.1:7409/ingest/a6c37aa4-5362-4649-b46c-eb957ab3d12b", {
          method: "POST",
          headers: { "Content-Type": "application/json", "X-Debug-Session-Id": "6cf66e" },
          body: JSON.stringify({
            sessionId: "6cf66e",
            location: "normalizeAdjacentChromeBlockSpacers",
            message: "inserted spacers between adjacent chrome blocks",
            data: { inserted, hypothesisId: "H-caret-gap" },
            timestamp: Date.now(),
          }),
        }).catch(() => {});
      }
      // #endregion
    }

    /** figure 안에 브라우저가 끼워 넣은 텍스트·<p>를 밖으로 빼 본문 구조를 복구합니다. */
    function repairImageFigureStrayContent(root) {
      if (!root?.querySelectorAll) return;
      let repaired = 0;
      root.querySelectorAll("figure.image-block").forEach((fig) => {
        const mount = fig.closest(".image-gallery") || fig;
        Array.from(fig.children).forEach((child) => {
          if (child.tagName === "P") {
            mount.parentNode.insertBefore(child, mount.nextSibling);
            repaired += 1;
          }
        });
        Array.from(fig.childNodes).forEach((node) => {
          if (node.nodeType !== Node.TEXT_NODE) return;
          const raw = stripZeroWidthCharacters(node.textContent || "");
          const t = raw.trim();
          if (!t) {
            if (!raw.length) node.remove();
            return;
          }
          const p = document.createElement("p");
          p.textContent = t;
          mount.parentNode.insertBefore(p, mount);
          node.remove();
          repaired += 1;
        });
      });
      // #region agent log
      if (repaired > 0) {
        fetch("http://127.0.0.1:7409/ingest/a6c37aa4-5362-4649-b46c-eb957ab3d12b", {
          method: "POST",
          headers: { "Content-Type": "application/json", "X-Debug-Session-Id": "6cf66e" },
          body: JSON.stringify({
            sessionId: "6cf66e",
            location: "repairImageFigureStrayContent",
            message: "moved stray text or P out of figure",
            data: { repaired, hypothesisId: "H-figure-stray" },
            timestamp: Date.now(),
          }),
        }).catch(() => {});
      }
      // #endregion
    }

    /**
     * figure·트랙만 비편집(본문 글자가 img 앞으로 새는 것 방지). .image-gallery 래퍼는 비우지 않음 — 블록 단위 선택·삭제가 되도록.
     * 동영상 블록 래퍼도 마찬가지로 비우지 않고, beforeinput으로 미디어 껍질 내부 입력만 막음.
     */
    function ensureImageGalleryContenteditableShells(root) {
      if (!root?.querySelectorAll) return;
      root.querySelectorAll(".image-gallery").forEach((el) => el.removeAttribute("contenteditable"));
      root.querySelectorAll(".image-gallery__track").forEach((el) => el.setAttribute("contenteditable", "false"));
      root.querySelectorAll("figure.image-block").forEach((el) => el.setAttribute("contenteditable", "false"));
      root.querySelectorAll("figure.image-block figcaption").forEach((el) => el.setAttribute("contenteditable", "true"));
      root.querySelectorAll(".image-gallery > .image-gallery__caption").forEach((el) =>
        el.setAttribute("contenteditable", "true"),
      );
      root.querySelectorAll(".embed-block").forEach((el) => el.removeAttribute("contenteditable"));
      root.querySelectorAll(".embed-block .embed-block__caption").forEach((el) => el.setAttribute("contenteditable", "true"));
    }

    function ensureTableContenteditableShells(root) {
      if (!root?.querySelectorAll) return;
      root.querySelectorAll(".table-wrap").forEach((el) => el.setAttribute("contenteditable", "false"));
      root.querySelectorAll(".table-wrap__viewport").forEach((el) => el.setAttribute("contenteditable", "false"));
      root.querySelectorAll(".table-wrap table").forEach((el) => el.setAttribute("contenteditable", "false"));
    }

    /** figure(캡션 제외)·동영상 블록 본체에 글자가 들어가는 입력만 차단 — 삭제·선택은 그대로 */
    function preventStrayInsertIntoMediaShells(event) {
      const blockTypes = new Set([
        "insertText",
        "insertCompositionText",
        "insertParagraph",
        "insertLineBreak",
        "insertReplacementText",
        "insertFromPaste",
        "insertFromDrop",
      ]);
      if (!blockTypes.has(event.inputType)) return;
      const sel = getEditorSelection();
      if (!sel?.rangeCount) return;

      if (typeof event.getTargetRanges === "function") {
        const trs = event.getTargetRanges();
        for (let i = 0; i < trs.length; i += 1) {
          let n = trs[i].startContainer;
          if (n.nodeType === Node.TEXT_NODE) n = n.parentElement;
          if (!n?.closest) continue;
          if (n.matches?.(".image-gallery__track")) {
            event.preventDefault();
            return;
          }
          if (n.closest("figure.image-block") && !n.closest("figcaption")) {
            event.preventDefault();
            return;
          }
          if (n.closest(".embed-block.ee-block-video") && !n.closest(".embed-block__caption")) {
            event.preventDefault();
            return;
          }
        }
      }

      let anchor = sel.anchorNode;
      if (anchor?.nodeType === Node.TEXT_NODE) anchor = anchor.parentElement;
      if (!anchor?.closest) return;

      if (anchor.matches?.(".image-gallery__track")) {
        event.preventDefault();
        return;
      }

      const inFig = anchor.closest("figure.image-block");
      if (inFig && !anchor.closest("figcaption")) {
        event.preventDefault();
        return;
      }

      const inEmbed = anchor.closest(".embed-block.ee-block-video");
      if (inEmbed && !anchor.closest(".embed-block__caption")) {
        event.preventDefault();
      }
    }

    /** 에디터 최상위에 있는 사진·동영상·파일 블록 — Backspace/Delete로 인접 위치에서 제거 */
    function isTopLevelMediaBlockElement(el) {
      return Boolean(
        el &&
          el.nodeType === Node.ELEMENT_NODE &&
          el.parentElement === editor &&
          (el.matches(".image-gallery, .embed-block.ee-block-video, .attachment-card") ||
            (el.matches("figure.image-block") && !el.classList.contains("image-gallery__item"))),
      );
    }

    function isTopLevelQuoteBlockElement(el) {
      return Boolean(
        el &&
          el.nodeType === Node.ELEMENT_NODE &&
          el.parentElement === editor &&
          el.matches("blockquote.quote-block"),
      );
    }

    function getEditorDirectChildAncestor(el) {
      let n = el;
      while (n && n.parentElement && n.parentElement !== editor) {
        n = n.parentElement;
      }
      return n && n !== editor ? n : null;
    }

    function isQuoteBlockEmpty(quote) {
      if (!quote?.matches?.("blockquote.quote-block")) return false;
      return stripZeroWidthCharacters(quote.textContent || "").replace(/\u00a0/g, " ").trim() === "";
    }

    function isCollapsedAtEditablePartTextEdge(range, element, backward) {
      if (!range?.collapsed || !element?.contains?.(range.startContainer)) return false;
      const probe = document.createRange();
      probe.selectNodeContents(element);
      try {
        if (backward) {
          probe.setEnd(range.startContainer, range.startOffset);
        } else {
          probe.setStart(range.startContainer, range.startOffset);
        }
      } catch {
        return false;
      }

      return stripZeroWidthCharacters(probe.toString() || "").replace(/\u00a0/g, " ").trim() === "";
    }

    function isCollapsedAtQuoteEdge(range, quote, backward) {
      if (!range?.collapsed || !quote?.matches?.("blockquote.quote-block")) return false;
      const editableParts = Array.from(quote.querySelectorAll("p, cite"));
      const targetPart = backward ? editableParts[0] : editableParts[editableParts.length - 1];
      if (!targetPart) return false;
      const anchorEl =
        range.startContainer.nodeType === Node.TEXT_NODE ? range.startContainer.parentElement : range.startContainer;
      if (!targetPart.contains(anchorEl) && targetPart !== anchorEl) return false;

      return isCollapsedAtEditablePartTextEdge(range, targetPart, backward);
    }

    function placeCaretInsideParagraph(paragraph, collapseToEnd = false) {
      if (!paragraph?.isConnected || paragraph.tagName !== "P") return false;
      const range = document.createRange();
      range.selectNodeContents(paragraph);
      range.collapse(!collapseToEnd);
      const selection = getEditorSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      saveSelection();
      editor.focus();
      return true;
    }

    function removeQuoteBlockAndFocus(quote, backward) {
      if (!isTopLevelQuoteBlockElement(quote)) return false;
      const previous = quote.previousElementSibling;
      const next = quote.nextElementSibling;
      quote.remove();
      const primaryTarget = backward ? previous : next;
      const fallbackTarget = backward ? next : previous;
      if (!placeCaretInsideParagraph(primaryTarget, backward) && !placeCaretInsideParagraph(fallbackTarget, backward)) {
        placeCaretAtEnd();
      }
      syncAll();
      return true;
    }

    function isCollapsedRangeAtNodeStart(range, blockEl) {
      if (!range || !blockEl) return false;
      const r = document.createRange();
      r.selectNodeContents(blockEl);
      r.collapse(true);
      return range.collapsed && range.compareBoundaryPoints(Range.START_TO_START, r) === 0;
    }

    function isCollapsedRangeAtNodeEnd(range, blockEl) {
      if (!range || !blockEl) return false;
      const r = document.createRange();
      r.selectNodeContents(blockEl);
      r.collapse(false);
      return range.collapsed && range.compareBoundaryPoints(Range.START_TO_START, r) === 0;
    }

    /** 빈 `<p><br></p>` 등에서 캐럿이 (br,0)으로 잡혀도 문단 맨 앞으로 본다 — 인접 미디어 블록 삭제·← 보정용 */
    function isCollapsedAtParagraphVisualStart(range, p) {
      if (!range?.collapsed || !p) return false;
      if (!p.contains(range.startContainer) && range.startContainer !== p) return false;
      if (isCollapsedRangeAtNodeStart(range, p)) return true;
      const only = p.childNodes.length === 1 && p.firstChild?.nodeName === "BR";
      return Boolean(
        only &&
          range.startContainer === p.firstChild &&
          range.startOffset === 0,
      );
    }

    function isCollapsedAtParagraphVisualEnd(range, p) {
      if (!range?.collapsed || !p) return false;
      if (!p.contains(range.startContainer) && range.startContainer !== p) return false;
      if (isCollapsedRangeAtNodeEnd(range, p)) return true;
      const children = p.childNodes;
      if (children.length === 1 && children[0]?.nodeName === "BR") {
        const br = children[0];
        return (
          (range.startContainer === p && range.startOffset === 1) ||
          (range.startContainer === br && range.startOffset === 0) ||
          (range.startContainer === p && range.startOffset === 0)
        );
      }
      return false;
    }

    function rangeEntirelyContainsNode(range, node) {
      if (!range || !node?.parentNode) return false;
      const inner = document.createRange();
      try {
        inner.selectNode(node);
      } catch {
        return false;
      }
      return (
        range.compareBoundaryPoints(Range.START_TO_START, inner) <= 0 &&
        range.compareBoundaryPoints(Range.END_TO_END, inner) >= 0
      );
    }

    function logMediaDeleteSuccess(branch, backward) {
      // #region agent log
      fetch("http://127.0.0.1:7409/ingest/a6c37aa4-5362-4649-b46c-eb957ab3d12b", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Debug-Session-Id": "6cf66e" },
        body: JSON.stringify({
          sessionId: "6cf66e",
          location: "attemptCollapsedDeleteAdjacentMedia",
          message: "removed adjacent top-level media block",
          data: { branch, backward, hypothesisId: "H-delete-media" },
          timestamp: Date.now(),
        }),
      }).catch(() => {});
      // #endregion
    }

    /** collapsed 캐럿에서 인접 최상위 미디어 블록 삭제 (keydown / beforeinput 공용) */
    function attemptCollapsedDeleteAdjacentMedia(range, backward) {
      if (!range || !editor.contains(range.commonAncestorContainer)) return false;

      const sc = range.startContainer;
      const so = range.startOffset;

      if (sc === editor && sc.nodeType === Node.ELEMENT_NODE) {
        const kids = editor.childNodes;
        if (backward && so > 0) {
          const prev = kids[so - 1];
          if (prev?.nodeType === Node.ELEMENT_NODE && isTopLevelMediaBlockElement(prev)) {
            prev.remove();
            logMediaDeleteSuccess("editor-gap-backward", backward);
            return true;
          }
        }
        if (!backward && so < kids.length) {
          const next = kids[so];
          if (next?.nodeType === Node.ELEMENT_NODE && isTopLevelMediaBlockElement(next)) {
            next.remove();
            logMediaDeleteSuccess("editor-gap-forward", backward);
            return true;
          }
        }
      }

      const anchorEl = sc.nodeType === Node.TEXT_NODE ? sc.parentElement : sc;
      const p = anchorEl.closest?.("p");
      if (!p || !editor.contains(p)) return false;
      const shell = getEditorDirectChildAncestor(p);
      if (!shell) return false;

      if (backward) {
        if (!isCollapsedAtParagraphVisualStart(range, p)) return false;
        const prev = shell.previousElementSibling;
        if (isTopLevelMediaBlockElement(prev)) {
          prev.remove();
          logMediaDeleteSuccess("p-after-media", backward);
          return true;
        }
      } else {
        if (!isCollapsedAtParagraphVisualEnd(range, p)) return false;
        const next = shell.nextElementSibling;
        if (isTopLevelMediaBlockElement(next)) {
          next.remove();
          logMediaDeleteSuccess("p-before-media", backward);
          return true;
        }
      }

      return false;
    }

    function attemptCollapsedDeleteAdjacentQuote(range, backward) {
      if (!range || !editor.contains(range.commonAncestorContainer)) return false;

      const sc = range.startContainer;
      const so = range.startOffset;

      if (sc === editor && sc.nodeType === Node.ELEMENT_NODE) {
        const kids = editor.childNodes;
        if (backward && so > 0) {
          const prev = kids[so - 1];
          if (isTopLevelQuoteBlockElement(prev)) {
            return removeQuoteBlockAndFocus(prev, true);
          }
        }
        if (!backward && so < kids.length) {
          const next = kids[so];
          if (isTopLevelQuoteBlockElement(next)) {
            return removeQuoteBlockAndFocus(next, false);
          }
        }
      }

      const anchorEl = sc.nodeType === Node.TEXT_NODE ? sc.parentElement : sc;
      const paragraph = anchorEl.closest?.("p");
      if (!paragraph || !editor.contains(paragraph)) return false;
      const shell = getEditorDirectChildAncestor(paragraph);
      if (!shell) return false;

      if (backward) {
        if (!isCollapsedAtEditablePartTextEdge(range, paragraph, true)) return false;
        const prev = shell.previousElementSibling;
        if (isTopLevelQuoteBlockElement(prev)) {
          return removeQuoteBlockAndFocus(prev, true);
        }
      } else {
        if (!isCollapsedAtEditablePartTextEdge(range, paragraph, false)) return false;
        const next = shell.nextElementSibling;
        if (isTopLevelQuoteBlockElement(next)) {
          return removeQuoteBlockAndFocus(next, false);
        }
      }

      return false;
    }

    function tryDeleteQuoteBlockFromSelection(backward) {
      const selection = getEditorSelection();
      if (!selection?.rangeCount) return false;

      const range = selection.getRangeAt(0);
      if (!editor.contains(range.commonAncestorContainer)) return false;

      if (!selection.isCollapsed) {
        const removableQuotes = [];
        editor.querySelectorAll(":scope > blockquote.quote-block").forEach((quote) => {
          if (rangeEntirelyContainsNode(range, quote)) {
            removableQuotes.push(quote);
          }
        });

        if (removableQuotes.length) {
          const focusReference = backward ? removableQuotes[0] : removableQuotes[removableQuotes.length - 1];
          const previous = focusReference.previousElementSibling;
          const next = focusReference.nextElementSibling;
          removableQuotes.forEach((quote) => quote.remove());
          const target = backward ? previous : next;
          const fallback = backward ? next : previous;
          if (!placeCaretInsideParagraph(target, backward) && !placeCaretInsideParagraph(fallback, backward)) {
            placeCaretAtEnd();
          }
          syncAll();
          return true;
        }

        return false;
      }

      const anchorEl =
        range.startContainer.nodeType === Node.TEXT_NODE ? range.startContainer.parentElement : range.startContainer;
      const quote = anchorEl?.closest?.("blockquote.quote-block");
      if (
        isTopLevelQuoteBlockElement(quote) &&
        (isQuoteBlockEmpty(quote) || isCollapsedAtQuoteEdge(range, quote, backward))
      ) {
        return removeQuoteBlockAndFocus(quote, backward);
      }

      return attemptCollapsedDeleteAdjacentQuote(range, backward);
    }

    function handleQuoteDeletionBeforeInput(event) {
      if (event.inputType !== "deleteContentBackward" && event.inputType !== "deleteContentForward") return;
      if (editingTableCell || getNearestTableCell()) return;
      const backward = event.inputType === "deleteContentBackward";
      if (tryDeleteQuoteBlockFromSelection(backward)) {
        event.preventDefault();
      }
    }

    function tryDeleteQuoteBlockWithKeyboard(event) {
      if (event.key !== "Backspace" && event.key !== "Delete") return false;
      if (event.metaKey || event.ctrlKey || event.altKey) return false;
      if (editingTableCell || getNearestTableCell()) return false;

      if (tryDeleteQuoteBlockFromSelection(event.key === "Backspace")) {
        event.preventDefault();
        return true;
      }

      return false;
    }

    function handleMediaDeletionBeforeInput(event) {
      if (event.inputType !== "deleteContentBackward" && event.inputType !== "deleteContentForward") return;
      if (editingTableCell || getNearestTableCell()) return;
      const selection = getEditorSelection();
      if (!selection?.rangeCount || !selection.isCollapsed) return;
      const range = selection.getRangeAt(0);
      const backward = event.inputType === "deleteContentBackward";
      if (attemptCollapsedDeleteAdjacentMedia(range, backward)) {
        event.preventDefault();
        syncAll();
      }
    }

    function tryEscapeFromMediaBlockWithArrows(event) {
      const arrowKeys = ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"];
      if (!arrowKeys.includes(event.key)) return false;
      if (event.metaKey || event.ctrlKey || event.altKey) return false;
      if (editingTableCell || getNearestTableCell()) return false;

      const selection = getEditorSelection();
      if (!selection?.rangeCount || !selection.isCollapsed) return false;
      const range = selection.getRangeAt(0);
      if (!editor.contains(range.commonAncestorContainer)) return false;

      let anchor = range.startContainer;
      if (anchor.nodeType === Node.TEXT_NODE) anchor = anchor.parentElement;

      const inFigCaption = anchor.closest("figure.image-block figcaption");
      const inEmbedCap = anchor.closest(".embed-block__caption");

      const tryMove = (blockEl) => {
        if (!blockEl || !editor.contains(blockEl)) return false;
        if (event.key === "ArrowRight" || event.key === "ArrowDown") {
          const next = blockEl.nextElementSibling;
          if (next?.tagName === "P") {
            event.preventDefault();
            const nr = document.createRange();
            nr.setStart(next, 0);
            nr.collapse(true);
            selection.removeAllRanges();
            selection.addRange(nr);
            saveSelection();
            syncContextToolbars();
            // #region agent log
            fetch("http://127.0.0.1:7409/ingest/a6c37aa4-5362-4649-b46c-eb957ab3d12b", {
              method: "POST",
              headers: { "Content-Type": "application/json", "X-Debug-Session-Id": "6cf66e" },
              body: JSON.stringify({
                sessionId: "6cf66e",
                location: "tryEscapeFromMediaBlockWithArrows",
                message: "moved caret to P after block",
                data: { hypothesisId: "H-arrow-escape", dir: "after" },
                timestamp: Date.now(),
              }),
            }).catch(() => {});
            // #endregion
            return true;
          }
        }
        if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
          const prev = blockEl.previousElementSibling;
          if (prev?.tagName === "P") {
            event.preventDefault();
            const nr = document.createRange();
            nr.selectNodeContents(prev);
            nr.collapse(false);
            selection.removeAllRanges();
            selection.addRange(nr);
            saveSelection();
            syncContextToolbars();
            // #region agent log
            fetch("http://127.0.0.1:7409/ingest/a6c37aa4-5362-4649-b46c-eb957ab3d12b", {
              method: "POST",
              headers: { "Content-Type": "application/json", "X-Debug-Session-Id": "6cf66e" },
              body: JSON.stringify({
                sessionId: "6cf66e",
                location: "tryEscapeFromMediaBlockWithArrows",
                message: "moved caret to P before block",
                data: { hypothesisId: "H-arrow-escape", dir: "before" },
                timestamp: Date.now(),
              }),
            }).catch(() => {});
            // #endregion
            return true;
          }
        }
        return false;
      };

      const gal = anchor.closest(".image-gallery");
      if (gal && !inFigCaption) {
        return tryMove(gal);
      }

      const soloFig = anchor.closest("figure.image-block");
      if (soloFig && !soloFig.closest(".image-gallery") && !inFigCaption) {
        return tryMove(soloFig);
      }

      const emb = anchor.closest(".embed-block.ee-block-video");
      if (emb && !inEmbedCap) {
        return tryMove(emb);
      }

      const att = anchor.closest(".attachment-card");
      if (att) {
        return tryMove(att);
      }

      return false;
    }

    function tryDeleteAdjacentTopLevelMediaBlock(event) {
      if (event.key !== "Backspace" && event.key !== "Delete") return false;
      if (event.metaKey || event.ctrlKey || event.altKey) return false;
      if (editingTableCell || getNearestTableCell()) return false;

      const selection = getEditorSelection();
      if (!selection?.rangeCount) return false;

      if (!selection.isCollapsed) {
        const range = selection.getRangeAt(0);
        const toRemove = [];
        editor
          .querySelectorAll(
            ":scope > .image-gallery, :scope > .embed-block.ee-block-video, :scope > .attachment-card, :scope > figure.image-block:not(.image-gallery__item)",
          )
          .forEach((block) => {
            if (rangeEntirelyContainsNode(range, block)) {
              toRemove.push(block);
            }
          });
        if (toRemove.length) {
          event.preventDefault();
          toRemove.forEach((b) => b.remove());
          syncAll();
          return true;
        }
        return false;
      }

      const range = selection.getRangeAt(0);
      if (attemptCollapsedDeleteAdjacentMedia(range, event.key === "Backspace")) {
        event.preventDefault();
        syncAll();
        return true;
      }

      return false;
    }
    
    function stripZeroWidthCharacters(value = "") {
      return value.replace(/\u200b/g, "");
    }
    
    function getElementAttributeSignature(element) {
      return Array.from(element.attributes)
        .map((attribute) => `${attribute.name}=${attribute.value}`)
        .sort()
        .join("|");
    }
    
    function canMergeStyledSpanPair(previousNode, nextNode) {
      return previousNode
        && nextNode
        && previousNode.nodeType === Node.ELEMENT_NODE
        && nextNode.nodeType === Node.ELEMENT_NODE
        && previousNode.tagName === "SPAN"
        && nextNode.tagName === "SPAN"
        && getElementAttributeSignature(previousNode) === getElementAttributeSignature(nextNode);
    }
    
    function mergeAdjacentStyledSpans(root) {
      if (!root?.childNodes?.length) return;
    
      Array.from(root.childNodes).forEach((child) => {
        if (child.nodeType === Node.ELEMENT_NODE) {
          mergeAdjacentStyledSpans(child);
        }
      });
    
      let current = root.firstChild;
    
      while (current) {
        if (current.nodeType === Node.TEXT_NODE && /^[\s\u00a0]+$/.test(current.textContent || "")) {
          const previousElement = current.previousSibling;
          const nextElement = current.nextSibling;
    
          if (canMergeStyledSpanPair(previousElement, nextElement)) {
            previousElement.appendChild(document.createTextNode(current.textContent));
            current.remove();
    
            while (nextElement.firstChild) {
              previousElement.appendChild(nextElement.firstChild);
            }
    
            nextElement.remove();
            current = previousElement;
            continue;
          }
        }
    
        if (canMergeStyledSpanPair(current, current.nextSibling)) {
          const nextSpan = current.nextSibling;
    
          while (nextSpan.firstChild) {
            current.appendChild(nextSpan.firstChild);
          }
    
          nextSpan.remove();
          continue;
        }
    
        current = current.nextSibling;
      }
    }
    
    function cleanupOutputTree(node) {
      if (!node) return;
    
      if (node.nodeType === Node.TEXT_NODE) {
        const normalizedText = stripZeroWidthCharacters(node.textContent || "");
        if (normalizedText !== node.textContent) {
          node.textContent = normalizedText;
        }
    
        if (!node.textContent) {
          node.remove();
        }
        return;
      }
    
      if (node.nodeType !== Node.ELEMENT_NODE && node.nodeType !== Node.DOCUMENT_FRAGMENT_NODE) {
        return;
      }
    
      Array.from(node.childNodes || []).forEach((child) => {
        cleanupOutputTree(child);
      });
    
      if (node.nodeType !== Node.ELEMENT_NODE) {
        return;
      }
    
      const element = node;

      if (element.hasAttribute?.("contenteditable")) {
        element.removeAttribute("contenteditable");
      }

      if (element.tagName === "P" && element.style?.lineHeight) {
        removeInlineStyleValue(element, "lineHeight");
      }
    
      if (element.tagName === "SPAN") {
        const normalizedText = stripZeroWidthCharacters(element.textContent || "");
        const hasElementChildren = element.children.length > 0;
    
        if (!hasElementChildren && normalizedText === "") {
          element.remove();
          return;
        }
    
        if (!hasElementChildren && normalizedText.trim() === "") {
          unwrapElement(element);
          return;
        }
    
        if (!element.attributes.length) {
          unwrapElement(element);
        }
      }
    
      if (element.tagName === "P") {
        const normalizedText = stripZeroWidthCharacters(element.textContent || "").trim();
        const hasLineBreak = !!element.querySelector("br");
    
        if (!normalizedText && !hasLineBreak) {
          element.remove();
        }
      }
    }
    
    function normalizeSavedHtmlTypography(root) {
      if (!root) {
        return;
      }

      root.querySelectorAll("span[style]").forEach((element) => {
        const fontSize = element.style.fontSize;
        if (fontSize) {
          const px = Number.parseInt(fontSize, 10);
          if (Number.isFinite(px)) {
            const sizeId = mapPxToNearestFontSizeId(px);
            const size = getTypographyLookup().sizeById[sizeId];
            if (size) {
              stripFontSizeClassesFromElement(element);
              element.classList.add(size.cssClass);
            }
          }
          element.style.fontSize = "";
        }

        if (!element.getAttribute("style")?.trim()) {
          element.removeAttribute("style");
        }
      });
    }

    function removeEmptyEditorBlocks(root) {
      if (!root) {
        return;
      }

      root
        .querySelectorAll(".embed-block, figure.image-block, .image-gallery, .attachment-card, .table-wrap")
        .forEach((element) => {
          const hasFigureImage = element.matches("figure.image-block") && element.querySelector("img");
          const hasGalleryImage = element.matches(".image-gallery") && element.querySelector("img");
          const hasVideo = element.matches(".embed-block") && element.querySelector("iframe, video");
          const hasFile = element.matches(".attachment-card") && element.querySelector("a[href]");
          const hasTable = element.matches(".table-wrap") && element.querySelector("table");

          if (!hasFigureImage && !hasGalleryImage && !hasVideo && !hasFile && !hasTable) {
            element.remove();
          }
        });
    }

    function removeEmptyEditorStructuralWrappers(root) {
      if (!root) {
        return;
      }

      const meaningfulSelector =
        "img, iframe, video, table, figure, picture, svg, canvas, .embed-block, .attachment-card, .table-wrap, .image-gallery, .code-block, .quote-block, hr";

      for (let pass = 0; pass < 12; pass++) {
        let removed = false;
        const divs = Array.from(root.querySelectorAll("div")).sort((a, b) => {
          const depth = (el) => {
            let d = 0;
            let n = el;
            while (n && n !== root) {
              d += 1;
              n = n.parentElement;
            }
            return d;
          };
          return depth(b) - depth(a);
        });

        for (const div of divs) {
          if (!root.contains(div)) {
            continue;
          }
          if (div.closest("td, th")) {
            continue;
          }
          if (div.querySelector(meaningfulSelector)) {
            continue;
          }

          const text = stripZeroWidthCharacters(div.textContent || "").trim();
          if (text) {
            continue;
          }

          const children = Array.from(div.children);
          const onlyBreaks = children.length > 0 && children.every((child) => child.tagName === "BR");
          const loneEmptyParagraph =
            children.length === 1 && children[0].tagName === "P" && isEmptyParagraph(children[0]);

          if (children.length === 0 || onlyBreaks || loneEmptyParagraph) {
            div.remove();
            removed = true;
          }
        }

        if (!removed) {
          break;
        }
      }
    }

    function normalizeMisnestedEditorBlocks(root) {
      if (!root) {
        return;
      }

      root.querySelectorAll(".embed-block .embed-block, .attachment-card .attachment-card").forEach((inner) => {
        const outer = inner.parentElement?.closest?.(".embed-block, .attachment-card, figure.image-block");
        if (!outer || outer === inner || !inner.parentNode) {
          return;
        }

        outer.parentNode.insertBefore(inner, outer.nextSibling);
      });

      root.querySelectorAll(".quote-block .quote-block").forEach((inner) => {
        const outer = inner.parentElement?.closest?.(".quote-block");
        if (!outer || outer === inner || !inner.parentNode || !outer.parentNode) {
          return;
        }

        outer.parentNode.insertBefore(inner, outer.nextSibling);
      });
    }

    function getEditorCloneForOutput() {
      const clone = editor.cloneNode(true);
      cleanupOutputTree(clone);
      normalizeSavedHtmlTypography(clone);
      mergeAdjacentStyledSpans(clone);
      removeEmptyEditorBlocks(clone);
      removeEmptyEditorStructuralWrappers(clone);
      normalizeMisnestedEditorBlocks(clone);

      while (isEmptyParagraph(clone.firstElementChild) && isCaretBoundaryBlock(clone.firstElementChild?.nextElementSibling)) {
        clone.firstElementChild.remove();
      }

      while (isEmptyParagraph(clone.lastElementChild)) {
        clone.lastElementChild.remove();
      }

      return clone;
    }
    
    function normalizeEditorForSave() {
      const clone = getEditorCloneForOutput();
      editor.innerHTML = clone.innerHTML;
      ensureEditableSurface();
      placeCaretAtEnd();
      syncAll();
    }
    
    function getEditorMarkupForOutput() {
      const clone = getEditorCloneForOutput();
      return clone.innerHTML.trim();
    }
    
    function normalizeNodeText(node) {
      return (node?.textContent || "").replace(/\s+/g, " ").trim();
    }

    function stripParagraphLineHeightStyles() {
      editor.querySelectorAll("p").forEach((paragraph) => {
        removeInlineStyleValue(paragraph, "lineHeight");
      });
    }

    /** 캡션·동영상 설명·인용구는 텍스트만 허용 — 표/본문/이미지 블록 구조는 건드리지 않음 */
    function getActivePlainTextShellElement() {
      const selection = getEditorSelection();
      if (!selection?.focusNode) return null;
      const start = selection.focusNode.nodeType === Node.TEXT_NODE ? selection.focusNode.parentElement : selection.focusNode;
      if (!start?.closest) return null;
      const inQuote = start.closest("blockquote.quote-block");
      if (inQuote) return inQuote;
      const galleryCap = start.closest(".image-gallery > .image-gallery__caption");
      if (galleryCap) return galleryCap;
      const embedCap = start.closest(".embed-block .embed-block__caption");
      if (embedCap) return embedCap;
      const fig = start.closest("figcaption");
      if (fig && fig.closest("figure.image-block")) return fig;
      return null;
    }

    function sanitizePlainTextOnlyRegions(root) {
      if (!root?.querySelectorAll) return;
      const skipEl = getActivePlainTextShellElement();

      root.querySelectorAll("figure.image-block figcaption, figure.image-gallery__item figcaption").forEach((el) => {
        if (skipEl && (skipEl === el || skipEl.contains(el))) return;
        el.textContent = el.textContent || "";
      });

      root.querySelectorAll(".image-gallery > .image-gallery__caption").forEach((el) => {
        if (skipEl && (skipEl === el || skipEl.contains(el))) return;
        el.textContent = el.textContent || "";
      });

      root.querySelectorAll(".embed-block .embed-block__caption").forEach((el) => {
        if (skipEl && (skipEl === el || skipEl.contains(el))) return;
        el.textContent = el.textContent || "";
      });

      root.querySelectorAll("blockquote.quote-block").forEach((quote) => {
        if (skipEl && (skipEl === quote || skipEl.contains(quote))) return;
        quote
          .querySelectorAll(
            "img, iframe, video, picture, svg, canvas, figure, table, .image-gallery, .embed-block, .table-wrap, .attachment-card, .code-block, hr",
          )
          .forEach((n) => n.remove());
        quote.querySelectorAll("blockquote").forEach((nested) => nested.remove());
        quote.querySelectorAll("p, cite").forEach((el) => {
          el.textContent = el.textContent || "";
        });
        Array.from(quote.children).forEach((child) => {
          if (!child.matches?.("p, cite")) {
            child.remove();
          }
        });
      });
    }

    function normalizePastedText(text = "") {
      return stripZeroWidthCharacters(text)
        .replace(/\u00a0/g, " ")
        .replace(/\r\n?/g, "\n")
        .replace(/\n{2,}/g, "\n");
    }
    
    function extractPlainTextFromClipboard(clipboardData) {
      if (!clipboardData) return "";
    
      const plainText = clipboardData.getData("text/plain");
      if (plainText) {
        return normalizePastedText(plainText);
      }
    
      const html = clipboardData.getData("text/html");
      if (!html) {
        return "";
      }
    
      const container = document.createElement("div");
      container.innerHTML = html;
    
      return normalizePastedText(container.innerText || container.textContent || "");
    }
    
    function serializeEditorNode(node) {
      if (!node) return null;
    
      if (node.nodeType === Node.TEXT_NODE) {
        const text = normalizeNodeText(node);
        return text ? { type: "text", text } : null;
      }
    
      if (node.nodeType !== Node.ELEMENT_NODE) {
        return null;
      }
    
      const element = node;
    
      if (element.tagName === "P") {
        if (isEmptyParagraph(element)) return null;
        return {
          type: "paragraph",
          text: normalizeNodeText(element),
          html: element.innerHTML.trim(),
        };
      }
    
      if (/^H[1-3]$/.test(element.tagName)) {
        return {
          type: "heading",
          level: Number(element.tagName.slice(1)),
          text: normalizeNodeText(element),
          html: element.innerHTML.trim(),
        };
      }
    
      if (element.matches(".quote-block")) {
        return {
          type: "quote",
          text: normalizeNodeText(element.querySelector("p") || element),
          citation: normalizeNodeText(element.querySelector("cite")),
          html: element.outerHTML,
        };
      }
    
      if (element.tagName === "BLOCKQUOTE") {
        return {
          type: "indent",
          text: normalizeNodeText(element),
          html: element.outerHTML,
        };
      }
    
      if (element.tagName === "HR") {
        return { type: "divider" };
      }
    
      if (element.matches("figure") && !element.matches(".image-gallery__item")) {
        const image = element.querySelector("img");
        ensureImageBlockPxMigrated(element);
        const fit = element.dataset.widthFit === "true";
        const w = element.dataset.widthPx;
        return {
          type: "image",
          src: image?.getAttribute("src") || "",
          alt: image?.getAttribute("alt") || "",
          caption: normalizeNodeText(element.querySelector("figcaption")),
          align: "center",
          widthFit: fit,
          width:
            fit || w === "auto" || w === undefined || String(w).trim() === ""
              ? "auto"
              : parseInteger(w, 640),
        };
      }

      if (element.matches(".image-gallery")) {
        ensureImageBlockPxMigrated(element);
        const items = Array.from(element.querySelectorAll(".image-gallery__item")).map((itemFigure) => {
          const image = itemFigure.querySelector("img");
          migrateLegacyGalleryItemWidth(itemFigure);
          const itemFit = itemFigure.dataset.widthFit === "true";
          const iw = itemFigure.dataset.itemWidthPx;
          return {
            src: image?.getAttribute("src") || "",
            alt: image?.getAttribute("alt") || "",
            caption: normalizeNodeText(itemFigure.querySelector("figcaption")),
            widthFit: itemFit,
            itemWidthPx:
              itemFit || iw === "auto" || iw === undefined || String(iw).trim() === ""
                ? "auto"
                : parseInteger(iw, DEFAULT_GALLERY_ITEM_WIDTH_PX),
          };
        });
        return {
          type: "image-gallery",
          align: "center",
          caption: normalizeNodeText(element.querySelector(".image-gallery__caption")),
          items,
        };
      }
    
      if (element.matches(".embed-block")) {
        const media = element.querySelector("iframe, video");
        return {
          type: "video",
          src: media?.getAttribute("src") || "",
          caption: normalizeNodeText(element.querySelector(".embed-block__caption")),
        };
      }
    
      if (element.matches(".attachment-card")) {
        const link = element.querySelector("a");
        return {
          type: "file",
          name: normalizeNodeText(element.querySelector(".attachment-card__name")),
          description: normalizeNodeText(element.querySelector(".attachment-card__sub")),
          url: link?.getAttribute("href") || "",
          download: link?.getAttribute("download") || "",
        };
      }
    
      if (element.matches(".table-wrap")) {
        return {
          type: "table",
          overflowMode: element.dataset.overflowMode || "scroll",
          cornerStyle: element.dataset.cornerStyle || "round",
          rows: Array.from(element.querySelectorAll("tr")).map((row) =>
            Array.from(row.children).map((cell) => ({
              text: normalizeNodeText(cell),
              colspan: parseInteger(cell.getAttribute("colspan"), 1),
              rowspan: parseInteger(cell.getAttribute("rowspan"), 1),
            })),
          ),
        };
      }
    
      if (element.matches(".code-block")) {
        return {
          type: "code",
          language: element.dataset.language || "",
          code: element.querySelector("code")?.textContent || element.textContent || "",
        };
      }
    
      if (element.tagName === "UL" || element.tagName === "OL") {
        return {
          type: element.tagName === "OL" ? "ordered-list" : "unordered-list",
          items: Array.from(element.querySelectorAll(":scope > li")).map((item) => normalizeNodeText(item)),
        };
      }
    
      return {
        type: element.tagName.toLowerCase(),
        text: normalizeNodeText(element),
        html: element.outerHTML,
      };
    }
    
    function buildEditorJsonPayload() {
      const clone = getEditorCloneForOutput();
      const plainText = normalizeNodeText(clone);
    
      return {
        savedAt: new Date().toISOString(),
        editorId: easyEditorRuntimeConfig.editorId,
        editor: {
          html: clone.innerHTML.trim(),
          text: plainText,
          characters: plainText.length,
        },
      };
    }
    
    function placeCaretAtEnd() {
      ensureEditableSurface();
      editor.focus();
      const range = document.createRange();
      range.selectNodeContents(editor);
      range.collapse(false);
      const selection = getEditorSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      saveSelection();
    }
    
    function isEasyEditorBlockRoot(node) {
      if (!node || node.nodeType !== Node.ELEMENT_NODE) {
        return false;
      }

      /* 갤러리 장(figure.image-gallery__item)은 호스트로 쓰지 않음 — 삽입이 .image-gallery__track 안으로 들어가 깨짐 */
      return Boolean(
        node.matches(
          "figure.image-block:not(.image-gallery__item), .image-gallery, .embed-block, .table-wrap, .attachment-card, blockquote.quote-block",
        ),
      );
    }

    function findEnclosingBlockHost(root) {
      let current = root?.nodeType === Node.TEXT_NODE ? root.parentElement : root;
      const inTableCell = Boolean(
        (root?.nodeType === Node.TEXT_NODE ? root.parentElement : root)?.closest?.("td, th"),
      );

      while (current && current !== editor) {
        if (isEasyEditorBlockRoot(current)) {
          if (inTableCell && current.matches(".table-wrap")) {
            current = current.parentElement;
            continue;
          }
          return current;
        }
        current = current.parentElement;
      }
      return null;
    }

    /** selection이 속한 에디터 최상위 자식(문단·블록 래퍼 등) */
    function getEditorDirectChildSection(node) {
      let n = node?.nodeType === Node.TEXT_NODE ? node.parentElement : node;
      if (!n || !editor.contains(n)) return null;
      while (n.parentElement && n.parentElement !== editor) {
        n = n.parentElement;
      }
      return n && n !== editor ? n : null;
    }

    /**
     * contenteditable에서 미디어 블록 직전·직후 경계에 캐럿이 있을 때 →/↓ 가 다음 <p>로 넘어가지 않는 브라우저 동작 보완
     */
    function tryNudgeCaretAcrossTopLevelBlockGap(event) {
      if (event.key !== "ArrowRight" && event.key !== "ArrowDown") return false;
      if (event.metaKey || event.ctrlKey || event.altKey) return false;

      const selection = getEditorSelection();
      if (!selection || !selection.rangeCount || !selection.isCollapsed) return false;

      const range = selection.getRangeAt(0);
      if (!editor.contains(range.commonAncestorContainer)) return false;
      if (getNearestTableCell() || editingTableCell) return false;

      const sc = range.startContainer;
      const so = range.startOffset;
      if (sc !== editor || sc.nodeType !== Node.ELEMENT_NODE) return false;

      const kids = editor.childNodes;
      const len = kids.length;

      if (so === 0 && len > 0) {
        const first = kids[0];
        if (first.nodeType === Node.ELEMENT_NODE && isEditorChromeBlock(first)) {
          let target = first.nextSibling;
          while (target && target.nodeType !== Node.ELEMENT_NODE) {
            target = target.nextSibling;
          }
          if (target?.tagName === "P") {
            event.preventDefault();
            const nr = document.createRange();
            nr.setStart(target, 0);
            nr.collapse(true);
            selection.removeAllRanges();
            selection.addRange(nr);
            saveSelection();
            syncContextToolbars();
            // #region agent log
            fetch("http://127.0.0.1:7409/ingest/a6c37aa4-5362-4649-b46c-eb957ab3d12b", {
              method: "POST",
              headers: { "Content-Type": "application/json", "X-Debug-Session-Id": "6cf66e" },
              body: JSON.stringify({
                sessionId: "6cf66e",
                location: "tryNudgeCaretAcrossTopLevelBlockGap:beforeFirstBlock",
                message: "nudged caret into following P",
                data: { hypothesisId: "H-arrow-nudge" },
                timestamp: Date.now(),
              }),
            }).catch(() => {});
            // #endregion
            return true;
          }
        }
      }

      if (so > 0 && so <= len) {
        const prev = kids[so - 1];
        const here = kids[so];
        if (
          prev?.nodeType === Node.ELEMENT_NODE &&
          isEditorChromeBlock(prev) &&
          here?.nodeName === "P"
        ) {
          event.preventDefault();
          const nr = document.createRange();
          nr.setStart(here, 0);
          nr.collapse(true);
          selection.removeAllRanges();
          selection.addRange(nr);
          saveSelection();
          syncContextToolbars();
          // #region agent log
          fetch("http://127.0.0.1:7409/ingest/a6c37aa4-5362-4649-b46c-eb957ab3d12b", {
            method: "POST",
            headers: { "Content-Type": "application/json", "X-Debug-Session-Id": "6cf66e" },
            body: JSON.stringify({
              sessionId: "6cf66e",
              location: "tryNudgeCaretAcrossTopLevelBlockGap:afterBlock",
              message: "nudged caret into following P",
              data: { hypothesisId: "H-arrow-nudge" },
              timestamp: Date.now(),
            }),
          }).catch(() => {});
          // #endregion
          return true;
        }
      }

      return false;
    }

    /**
     * `<figure/>` 등 크롬 블록 바로 다음 `<p>` 맨 앞에서 ←/↑ 시, 브라우저가 비편집 블록을 건너뛰지 못하는 경우 보완
     * (이전 형제가 `<p>`면 그 끝으로, 없으면 블록 앞 경계로)
     */
    function tryNudgeCaretFromStartOfParagraphPastPrecedingChrome(event) {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowUp") return false;
      if (event.metaKey || event.ctrlKey || event.altKey) return false;
      if (getNearestTableCell() || editingTableCell) return false;

      const selection = getEditorSelection();
      if (!selection?.rangeCount || !selection.isCollapsed) return false;
      const range = selection.getRangeAt(0);
      if (!editor.contains(range.commonAncestorContainer)) return false;

      let anchor = range.startContainer;
      if (anchor.nodeType === Node.TEXT_NODE) anchor = anchor.parentElement;
      const p = anchor.closest?.("p");
      if (!p || p.parentElement !== editor || !editor.contains(p)) return false;
      if (!isCollapsedAtParagraphVisualStart(range, p)) return false;

      const prevBlock = p.previousElementSibling;
      if (!prevBlock || !isEditorChromeBlock(prevBlock)) return false;

      event.preventDefault();
      const nr = document.createRange();
      const prevP = prevBlock.previousElementSibling;
      if (prevP?.tagName === "P") {
        nr.selectNodeContents(prevP);
        nr.collapse(false);
      } else {
        nr.setStartBefore(prevBlock);
        nr.collapse(true);
      }
      selection.removeAllRanges();
      selection.addRange(nr);
      saveSelection();
      syncContextToolbars();
      // #region agent log
      fetch("http://127.0.0.1:7409/ingest/a6c37aa4-5362-4649-b46c-eb957ab3d12b", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Debug-Session-Id": "6cf66e" },
        body: JSON.stringify({
          sessionId: "6cf66e",
          location: "tryNudgeCaretFromStartOfParagraphPastPrecedingChrome",
          message: "nudged caret before preceding chrome block",
          data: { hypothesisId: "H-nudge-past-chrome" },
          timestamp: Date.now(),
        }),
      }).catch(() => {});
      // #endregion
      return true;
    }

    function isBlockLevelInsertion(node) {
      if (!node) {
        return false;
      }

      if (node.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
        return Array.from(node.childNodes).some(
          (child) => child.nodeType === Node.ELEMENT_NODE && isEasyEditorBlockRoot(child),
        );
      }

      if (node.nodeType === Node.ELEMENT_NODE) {
        return isEasyEditorBlockRoot(node);
      }

      return false;
    }

    function insertNodeAtSelection(node) {
      ensureEditableSurface();
      restoreSelectionForInsertion();
      const selection = getEditorSelection();
      let range = selection.rangeCount ? selection.getRangeAt(0) : null;

      if (!range || !editor.contains(range.commonAncestorContainer)) {
        placeCaretAtEnd();
        range = getEditorSelection().getRangeAt(0);
      }

      const host = findEnclosingBlockHost(range.commonAncestorContainer);
      const avoidNest = isBlockLevelInsertion(node) && host;
      const insertionEnd =
        node instanceof DocumentFragment && node.lastChild ? node.lastChild : node;

      /* 블록을 빈/일반 <p> 안에 넣으면 브라우저가 div·이미지 래퍼를 문단 안으로 밀어 넣어 캐럿이 깨짐 → 에디터 직계 형제로 삽입 */
      if (!avoidNest && isBlockLevelInsertion(node)) {
        const section = getEditorDirectChildSection(range.commonAncestorContainer);
        if (section?.tagName === "P") {
          range.deleteContents();
          const insertRef = section.nextSibling;
          let lastInserted = null;
          if (node instanceof DocumentFragment) {
            while (node.firstChild) {
              const ch = node.firstChild;
              editor.insertBefore(ch, insertRef);
              lastInserted = ch;
            }
          } else {
            editor.insertBefore(node, insertRef);
            lastInserted = node;
          }
          const shouldRemoveP = isEmptyParagraph(section);
          if (shouldRemoveP) {
            section.remove();
          }
          // #region agent log
          fetch("http://127.0.0.1:7409/ingest/a6c37aa4-5362-4649-b46c-eb957ab3d12b", {
            method: "POST",
            headers: { "Content-Type": "application/json", "X-Debug-Session-Id": "6cf66e" },
            body: JSON.stringify({
              sessionId: "6cf66e",
              location: "insertNodeAtSelection:hoistFromP",
              message: "block insert hoisted out of top-level P",
              data: { hypothesisId: "H-hoist-p", removedEmptyP: shouldRemoveP },
              timestamp: Date.now(),
            }),
          }).catch(() => {});
          // #endregion
          const nextRange = document.createRange();
          if (lastInserted) {
            nextRange.setStartAfter(lastInserted);
            nextRange.collapse(true);
          } else {
            ensureTrailingEditableParagraph();
            placeCaretAtEnd();
            saveSelection();
            return;
          }
          selection.removeAllRanges();
          selection.addRange(nextRange);
          saveSelection();
          return;
        }
      }

      if (!avoidNest) {
        range.deleteContents();
        range.insertNode(node);
        if (insertionEnd?.parentNode) {
          range.setStartAfter(insertionEnd);
          range.collapse(true);
          selection.removeAllRanges();
          selection.addRange(range);
        }
        saveSelection();
        return;
      }

      if (host.parentElement) {
        host.parentElement.insertBefore(node, host.nextSibling);
      } else {
        editor.appendChild(node);
      }

      const nextRange = document.createRange();
      if (insertionEnd?.parentNode) {
        nextRange.setStartAfter(insertionEnd);
        nextRange.collapse(true);
      } else {
        nextRange.setStartAfter(host);
        nextRange.collapse(true);
      }
      selection.removeAllRanges();
      selection.addRange(nextRange);
      saveSelection();
    }
    
    function insertHtmlAtSelection(html) {
      const container = document.createElement("div");
      container.innerHTML = html;
      const fragment = document.createDocumentFragment();
      let lastChild = null;
    
      while (container.firstChild) {
        lastChild = container.firstChild;
        fragment.appendChild(container.firstChild);
      }
    
      insertNodeAtSelection(fragment);
    }
    
    function runCommand(command, value = null) {
      ensureEditableSurface();
      restoreSelection();
      document.execCommand(command, false, value);
      editor.focus();
      saveSelection();
      syncToolbarState();
      syncAll();
    }
    
    function toCssPropertyName(styleProperty) {
      return styleProperty.replace(/[A-Z]/g, (character) => `-${character.toLowerCase()}`);
    }
    
    function setInlineStyleValue(element, styleProperty, styleValue) {
      const cssProperty = toCssPropertyName(styleProperty);
      const declarations = (element.getAttribute("style") || "")
        .split(";")
        .map((part) => part.trim())
        .filter(Boolean)
        .filter((declaration) => !declaration.toLowerCase().startsWith(`${cssProperty}:`));
    
      declarations.push(`${cssProperty}: ${styleValue}`);
      element.setAttribute("style", `${declarations.join("; ")};`);
    }
    
    function removeInlineStyleValue(element, styleProperty) {
      const cssProperty = toCssPropertyName(styleProperty);
      const declarations = (element.getAttribute("style") || "")
        .split(";")
        .map((part) => part.trim())
        .filter(Boolean)
        .filter((declaration) => !declaration.toLowerCase().startsWith(`${cssProperty}:`));
    
      if (declarations.length) {
        element.setAttribute("style", `${declarations.join("; ")};`);
        return;
      }
    
      element.removeAttribute("style");
    }
    
    function unwrapElement(element) {
      const parent = element?.parentNode;
      if (!parent) return;
    
      while (element.firstChild) {
        parent.insertBefore(element.firstChild, element);
      }
    
      parent.removeChild(element);
    }
    
    function cleanupStyledNode(node) {
      if (!(node instanceof Element)) return;
      if (node.tagName !== "SPAN") return;
      if (node.attributes.length > 0) return;
      unwrapElement(node);
    }
    
    function clearStyleFromTree(node, styleProperty) {
      if (!(node instanceof Node)) return;
    
      Array.from(node.childNodes || []).forEach((child) => {
        clearStyleFromTree(child, styleProperty);
      });
    
      if (!(node instanceof Element)) return;
      if (!node.style?.[styleProperty]) {
        cleanupStyledNode(node);
        return;
      }
    
      removeInlineStyleValue(node, styleProperty);
      cleanupStyledNode(node);
    }
    
    function findStyledAncestor(node, styleProperty) {
      let current = node instanceof Element ? node : node?.parentElement;
    
      while (current && current !== editor) {
        if (current.style?.[styleProperty]) {
          return current;
        }
    
        current = current.parentElement;
      }
    
      return null;
    }
    
    function findClosestAnchor(node) {
      let current = node instanceof Element ? node : node?.parentElement;
    
      while (current && current !== editor) {
        if (current.tagName === "A") {
          return current;
        }
    
        current = current.parentElement;
      }
    
      return null;
    }
    
    function getSelectedAnchors() {
      const range = getCurrentRange();
      if (!range || !editor.contains(range.commonAncestorContainer)) {
        return [];
      }
    
      if (range.collapsed) {
        const anchor = findClosestAnchor(range.startContainer);
        return anchor ? [anchor] : [];
      }
    
      const anchors = new Set();
      const scope = range.commonAncestorContainer.nodeType === Node.ELEMENT_NODE
        ? range.commonAncestorContainer
        : range.commonAncestorContainer.parentElement;
    
      const directAnchor = findClosestAnchor(scope);
      if (directAnchor) {
        anchors.add(directAnchor);
      }
    
      scope?.querySelectorAll?.("a").forEach((anchor) => {
        try {
          if (range.intersectsNode(anchor)) {
            anchors.add(anchor);
          }
        } catch (error) {
          console.warn("link intersection check skipped", error);
        }
      });
    
      return Array.from(anchors);
    }
    
    function isSelectionInsideLink() {
      return getSelectedAnchors().length > 0;
    }
    
    function normalizeColorValue(rawValue) {
      const value = String(rawValue ?? "").trim();
      if (!value) return null;
    
      const hexCandidate = value.startsWith("#") ? value : `#${value}`;
      if (/^#[0-9a-f]{3}$/i.test(hexCandidate)) {
        return `#${hexCandidate
          .slice(1)
          .split("")
          .map((digit) => digit + digit)
          .join("")
          .toLowerCase()}`;
      }
    
      if (/^#[0-9a-f]{6}$/i.test(hexCandidate)) {
        return hexCandidate.toLowerCase();
      }
    
      const rgbMatch = value.match(
        /^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})(?:\s*,\s*(?:0|0?\.\d+|1))?\s*\)$/i,
      );
      if (!rgbMatch) return null;
    
      const rgbValues = rgbMatch.slice(1, 4).map((channel) => Number(channel));
      if (rgbValues.some((channel) => Number.isNaN(channel) || channel < 0 || channel > 255)) {
        return null;
      }
    
      return `#${rgbValues.map((channel) => channel.toString(16).padStart(2, "0")).join("")}`;
    }
    
    const inlineStyleBlockTags = new Set([
      "P",
      "DIV",
      "BLOCKQUOTE",
      "UL",
      "OL",
      "LI",
      "TABLE",
      "THEAD",
      "TBODY",
      "TFOOT",
      "TR",
      "TD",
      "TH",
      "PRE",
      "FIGURE",
      "FIGCAPTION",
      "H1",
      "H2",
      "H3",
    ]);
    
    
    
    function hexToRgbChannels(colorValue) {
      const normalizedColor = normalizeColorValue(colorValue);
      if (!normalizedColor) return null;
    
      const [r, g, b] = normalizedColor
        .slice(1)
        .match(/.{2}/g)
        .map((channel) => Number.parseInt(channel, 16));
    
      return { r, g, b };
    }
    
    function updateColorChip(chip, colorValue) {
      if (!chip) return;
      chip.style.setProperty("--chip-color", colorValue);
    }
    
    function hexToRgbString(colorValue) {
      const channels = hexToRgbChannels(colorValue);
      if (!channels) return "";
      return `rgb(${channels.r}, ${channels.g}, ${channels.b})`;
    }
    
    function rgbChannelsToHex({ r, g, b }) {
      return `#${[r, g, b].map((channel) => clampNumber(Math.round(channel), 0, 255).toString(16).padStart(2, "0")).join("")}`;
    }
    
    function rgbChannelsToHsv({ r, g, b }) {
      const red = clampNumber(r, 0, 255) / 255;
      const green = clampNumber(g, 0, 255) / 255;
      const blue = clampNumber(b, 0, 255) / 255;
      const max = Math.max(red, green, blue);
      const min = Math.min(red, green, blue);
      const delta = max - min;
      let hue = 0;
    
      if (delta !== 0) {
        if (max === red) {
          hue = ((green - blue) / delta) % 6;
        } else if (max === green) {
          hue = (blue - red) / delta + 2;
        } else {
          hue = (red - green) / delta + 4;
        }
      }
    
      hue = Math.round((((hue * 60) + 360) % 360) * 10) / 10;
    
      return {
        h: hue,
        s: Math.round((max === 0 ? 0 : (delta / max) * 100) * 10) / 10,
        v: Math.round(max * 1000) / 10,
      };
    }
    
    function hexToHsv(colorValue) {
      const channels = hexToRgbChannels(colorValue);
      if (!channels) return null;
      return rgbChannelsToHsv(channels);
    }
    
    function hsvToRgbChannels({ h, s, v }) {
      const hue = ((Number(h) % 360) + 360) % 360;
      const saturation = clampNumber(Number(s), 0, 100) / 100;
      const value = clampNumber(Number(v), 0, 100) / 100;
      const chroma = value * saturation;
      const segment = hue / 60;
      const x = chroma * (1 - Math.abs((segment % 2) - 1));
      const match = value - chroma;
    
      let red = 0;
      let green = 0;
      let blue = 0;
    
      if (segment >= 0 && segment < 1) {
        red = chroma;
        green = x;
      } else if (segment < 2) {
        red = x;
        green = chroma;
      } else if (segment < 3) {
        green = chroma;
        blue = x;
      } else if (segment < 4) {
        green = x;
        blue = chroma;
      } else if (segment < 5) {
        red = x;
        blue = chroma;
      } else {
        red = chroma;
        blue = x;
      }
    
      return {
        r: Math.round((red + match) * 255),
        g: Math.round((green + match) * 255),
        b: Math.round((blue + match) * 255),
      };
    }
    
    function applyInlineStyleToTree(node, styleProperty, styleValue) {
      if (!node) return;
    
      if (node.nodeType === Node.TEXT_NODE) {
        const normalizedText = stripZeroWidthCharacters(node.textContent || "");
        if (!normalizedText) return;
    
        if (!normalizedText.trim()) {
          node.textContent = normalizedText;
          return;
        }
    
        const parent = node.parentNode;
        if (!parent) return;
    
        const span = document.createElement("span");
        setInlineStyleValue(span, styleProperty, styleValue);
        parent.replaceChild(span, node);
        span.appendChild(node);
        return;
      }
    
      if (node.nodeType === Node.ELEMENT_NODE) {
        const element = node;
        if (element.tagName === "BR") return;
    
        if (!inlineStyleBlockTags.has(element.tagName)) {
          setInlineStyleValue(element, styleProperty, styleValue);
          Array.from(element.childNodes || []).forEach((child) => {
            if (child.nodeType === Node.ELEMENT_NODE) {
              applyInlineStyleToTree(child, styleProperty, styleValue);
            }
          });
          return;
        }
      }
    
      Array.from(node.childNodes || []).forEach((child) => {
        applyInlineStyleToTree(child, styleProperty, styleValue);
      });
    }

    function getTypographyLookup() {
      const typo = easyEditorRuntimeConfig.editorSettings.typography;
      const fontById = Object.fromEntries((typo.fonts || []).map((font) => [font.id, font]));
      const sizeById = Object.fromEntries((typo.fontSizes || []).map((size) => [size.id, size]));
      return { typo, fontById, sizeById };
    }

    function getAllFontFamilyClassNames() {
      return getResolvedTypographyFonts().map((font) => font.cssClass);
    }

    function getAllFontSizeClassNames() {
      return (easyEditorRuntimeConfig.editorSettings.typography.fontSizes || []).map((size) => size.cssClass);
    }

    function resolveFontStackById(id) {
      const font = getTypographyLookup().fontById[id];
      return font ? font.stack : id;
    }

    function resolveFontSizePixelsById(sizeId) {
      const map = {
        1: 12,
        2: 14,
        3: 16,
        4: 18,
        5: 24,
        6: 32,
      };
      const key = Number(sizeId);
      if (Number.isFinite(key) && map[key]) {
        return map[key];
      }
      const parsed = Number.parseInt(String(sizeId), 10);
      return Number.isFinite(parsed) ? parsed : 16;
    }

    function mapPxToNearestFontSizeId(pxNum) {
      const tiers = [
        ["1", 12],
        ["2", 14],
        ["3", 16],
        ["4", 18],
        ["5", 24],
        ["6", 32],
      ];
      let bestId = "3";
      let bestDiff = Infinity;
      tiers.forEach(([id, value]) => {
        const diff = Math.abs(value - pxNum);
        if (diff < bestDiff) {
          bestDiff = diff;
          bestId = id;
        }
      });
      return bestId;
    }

    function findFontFamilyIdFromElement(start) {
      let element = start;
      const fonts = getResolvedTypographyFonts();
      while (element && element !== editor) {
        if (element.nodeType === Node.ELEMENT_NODE) {
          for (const font of fonts) {
            if (element.classList?.contains(font.cssClass)) {
              return font.id;
            }
          }
        }
        element = element.parentElement;
      }
      return null;
    }

    function findFontSizeIdFromElement(start) {
      let element = start;
      const sizes = easyEditorRuntimeConfig.editorSettings.typography.fontSizes || [];
      while (element && element !== editor) {
        if (element.nodeType === Node.ELEMENT_NODE) {
          for (const size of sizes) {
            if (element.classList?.contains(size.cssClass)) {
              return size.id;
            }
          }
        }
        element = element.parentElement;
      }
      return null;
    }

    function stripFontFamilyClassesFromElement(element) {
      getAllFontFamilyClassNames().forEach((className) => element.classList.remove(className));
    }

    function stripFontSizeClassesFromElement(element) {
      getAllFontSizeClassNames().forEach((className) => element.classList.remove(className));
    }

    function applyFontFamilyClassToTree(node, fontCssClass) {
      if (!node) {
        return;
      }

      if (node.nodeType === Node.TEXT_NODE) {
        const normalizedText = stripZeroWidthCharacters(node.textContent || "");
        if (!normalizedText) {
          return;
        }

        if (!normalizedText.trim()) {
          node.textContent = normalizedText;
          return;
        }

        const parent = node.parentNode;
        if (!parent) {
          return;
        }

        const span = document.createElement("span");
        stripFontFamilyClassesFromElement(span);
        span.classList.add(fontCssClass);
        removeInlineStyleValue(span, "fontFamily");
        parent.replaceChild(span, node);
        span.appendChild(node);
        return;
      }

      if (node.nodeType === Node.ELEMENT_NODE) {
        const element = node;
        if (element.tagName === "BR") {
          return;
        }

        if (!inlineStyleBlockTags.has(element.tagName)) {
          stripFontFamilyClassesFromElement(element);
          element.classList.add(fontCssClass);
          removeInlineStyleValue(element, "fontFamily");
          Array.from(element.childNodes || []).forEach((child) => {
            if (child.nodeType === Node.ELEMENT_NODE) {
              applyFontFamilyClassToTree(child, fontCssClass);
            }
          });
          return;
        }
      }

      Array.from(node.childNodes || []).forEach((child) => {
        applyFontFamilyClassToTree(child, fontCssClass);
      });
    }

    function applyFontSizeClassToTree(node, sizeCssClass) {
      if (!node) {
        return;
      }

      if (node.nodeType === Node.TEXT_NODE) {
        const normalizedText = stripZeroWidthCharacters(node.textContent || "");
        if (!normalizedText) {
          return;
        }

        if (!normalizedText.trim()) {
          node.textContent = normalizedText;
          return;
        }

        const parent = node.parentNode;
        if (!parent) {
          return;
        }

        const span = document.createElement("span");
        stripFontSizeClassesFromElement(span);
        span.classList.add(sizeCssClass);
        removeInlineStyleValue(span, "fontSize");
        parent.replaceChild(span, node);
        span.appendChild(node);
        return;
      }

      if (node.nodeType === Node.ELEMENT_NODE) {
        const element = node;
        if (element.tagName === "BR") {
          return;
        }

        if (!inlineStyleBlockTags.has(element.tagName)) {
          stripFontSizeClassesFromElement(element);
          element.classList.add(sizeCssClass);
          removeInlineStyleValue(element, "fontSize");
          Array.from(element.childNodes || []).forEach((child) => {
            if (child.nodeType === Node.ELEMENT_NODE) {
              applyFontSizeClassToTree(child, sizeCssClass);
            }
          });
          return;
        }
      }

      Array.from(node.childNodes || []).forEach((child) => {
        applyFontSizeClassToTree(child, sizeCssClass);
      });
    }

    function wrapSelectionWithFontFamilyClass(fontCssClass) {
      ensureEditableSurface();
      restoreSelection();
      editor.focus();
      const selection = getEditorSelection();
      if (!selection.rangeCount) {
        return;
      }

      const range = selection.getRangeAt(0);
      if (!editor.contains(range.commonAncestorContainer)) {
        return;
      }

      if (range.collapsed) {
        const span = document.createElement("span");
        stripFontFamilyClassesFromElement(span);
        span.classList.add(fontCssClass);
        span.innerHTML = "\u200b";
        range.insertNode(span);

        const nextRange = document.createRange();
        nextRange.setStart(span.firstChild, 1);
        nextRange.collapse(true);
        selection.removeAllRanges();
        selection.addRange(nextRange);
        savedRange = nextRange.cloneRange();
      } else {
        const fragment = range.extractContents();
        applyFontFamilyClassToTree(fragment, fontCssClass);
        const lastNode = fragment.lastChild;
        range.insertNode(fragment);

        const nextRange = document.createRange();
        if (lastNode) {
          nextRange.setStartAfter(lastNode);
          nextRange.collapse(true);
        } else {
          nextRange.setStart(range.endContainer, range.endOffset);
          nextRange.collapse(true);
        }
        selection.removeAllRanges();
        selection.addRange(nextRange);
        savedRange = nextRange.cloneRange();
      }

      syncAll();
    }

    function wrapSelectionWithFontSizeClass(sizeCssClass) {
      ensureEditableSurface();
      restoreSelection();
      editor.focus();
      const selection = getEditorSelection();
      if (!selection.rangeCount) {
        return;
      }

      const range = selection.getRangeAt(0);
      if (!editor.contains(range.commonAncestorContainer)) {
        return;
      }

      if (range.collapsed) {
        const span = document.createElement("span");
        stripFontSizeClassesFromElement(span);
        span.classList.add(sizeCssClass);
        span.innerHTML = "\u200b";
        range.insertNode(span);

        const nextRange = document.createRange();
        nextRange.setStart(span.firstChild, 1);
        nextRange.collapse(true);
        selection.removeAllRanges();
        selection.addRange(nextRange);
        savedRange = nextRange.cloneRange();
      } else {
        const fragment = range.extractContents();
        applyFontSizeClassToTree(fragment, sizeCssClass);
        const lastNode = fragment.lastChild;
        range.insertNode(fragment);

        const nextRange = document.createRange();
        if (lastNode) {
          nextRange.setStartAfter(lastNode);
          nextRange.collapse(true);
        } else {
          nextRange.setStart(range.endContainer, range.endOffset);
          nextRange.collapse(true);
        }
        selection.removeAllRanges();
        selection.addRange(nextRange);
        savedRange = nextRange.cloneRange();
      }

      syncAll();
    }
    
    function wrapSelectionWithSpan(styleProperty, styleValue) {
      ensureEditableSurface();
      restoreSelection();
      editor.focus();
      const selection = getEditorSelection();
      if (!selection.rangeCount) return;
    
      const range = selection.getRangeAt(0);
      if (!editor.contains(range.commonAncestorContainer)) return;
    
      if (range.collapsed) {
        const span = document.createElement("span");
        setInlineStyleValue(span, styleProperty, styleValue);
        span.innerHTML = "\u200b";
        range.insertNode(span);
    
        const nextRange = document.createRange();
        nextRange.setStart(span.firstChild, 1);
        nextRange.collapse(true);
        selection.removeAllRanges();
        selection.addRange(nextRange);
        savedRange = nextRange.cloneRange();
      } else {
        const fragment = range.extractContents();
        applyInlineStyleToTree(fragment, styleProperty, styleValue);
        const lastNode = fragment.lastChild;
        range.insertNode(fragment);
    
        const nextRange = document.createRange();
        if (lastNode) {
          nextRange.setStartAfter(lastNode);
          nextRange.collapse(true);
        } else {
          nextRange.setStart(range.endContainer, range.endOffset);
          nextRange.collapse(true);
        }
        selection.removeAllRanges();
        selection.addRange(nextRange);
        savedRange = nextRange.cloneRange();
      }
    
      syncAll();
    }
    
    function applyColorSelection(styleProperty, rawValue, colorInput, colorChip) {
      const normalizedColor = normalizeColorValue(rawValue);
      if (!normalizedColor) {
        return false;
      }
    
      if (colorInput) colorInput.value = normalizedColor;
      updateColorChip(colorChip, normalizedColor);
      return applySelectionInlineStyle(styleProperty, normalizedColor);
    }
    
    function clearSelectionStyle(styleProperty) {
      ensureEditableSurface();
      restoreSelection();
      editor.focus();
      const selection = getEditorSelection();
      if (!selection.rangeCount) return false;
    
      const range = selection.getRangeAt(0);
      if (!editor.contains(range.commonAncestorContainer)) return false;
    
      if (range.collapsed) {
        const styledAncestor = findStyledAncestor(range.startContainer, styleProperty);
        if (styledAncestor) {
          removeInlineStyleValue(styledAncestor, styleProperty);
          cleanupStyledNode(styledAncestor);
        }
    
        saveSelection();
        syncAll();
        return true;
      }
    
      const fragment = range.extractContents();
      clearStyleFromTree(fragment, styleProperty);
      const lastNode = fragment.lastChild;
      range.insertNode(fragment);
    
      if (lastNode) {
        range.setStartAfter(lastNode);
        range.collapse(true);
        selection.removeAllRanges();
        selection.addRange(range);
        savedRange = range.cloneRange();
      } else {
        saveSelection();
      }
    
      syncAll();
      return true;
    }

    function applySelectionInlineStyle(styleProperty, styleValue) {
      if (!isSelectionInsideTable()) {
        wrapSelectionWithSpan(styleProperty, styleValue);
        return true;
      }

      ensureEditableSurface();
      restoreSelection();
      editor.focus();

      const selection = getEditorSelection();
      if (!selection?.rangeCount) return false;

      const range = selection.getRangeAt(0);
      if (!editor.contains(range.commonAncestorContainer)) return false;

      const cells = getSelectedTableCells().filter(Boolean);
      if (range.collapsed || cells.length <= 1) {
        wrapSelectionWithSpan(styleProperty, styleValue);
        return true;
      }

      cells.forEach((cell) => {
        Array.from(cell.childNodes).forEach((child) => {
          applyInlineStyleToTree(child, styleProperty, styleValue);
        });
      });

      saveSelection();
      syncAll();
      return true;
    }

    function clearSelectionInlineStyle(styleProperty) {
      if (!isSelectionInsideTable()) {
        return clearSelectionStyle(styleProperty);
      }

      ensureEditableSurface();
      restoreSelection();
      editor.focus();

      const selection = getEditorSelection();
      if (!selection?.rangeCount) return false;

      const range = selection.getRangeAt(0);
      if (!editor.contains(range.commonAncestorContainer)) return false;

      const cells = getSelectedTableCells().filter(Boolean);
      if (range.collapsed || cells.length <= 1) {
        return clearSelectionStyle(styleProperty);
      }

      cells.forEach((cell) => {
        Array.from(cell.childNodes).forEach((child) => {
          clearStyleFromTree(child, styleProperty);
        });
      });

      saveSelection();
      syncAll();
      return true;
    }
    
    function setColorPopoverInvalidState(input, isInvalid) {
      input?.classList.toggle("is-invalid", isInvalid);
    }
    
    function syncColorPopoverUi(hsvState, colorValue) {
      if (!hsvState) return;
    
      const hue = clampNumber(Number(hsvState.h) || 0, 0, 360);
      const saturation = clampNumber(Number(hsvState.s) || 0, 0, 100);
      const brightness = clampNumber(Number(hsvState.v) || 0, 0, 100);
      const normalizedColor = normalizeColorValue(colorValue)
        || rgbChannelsToHex(hsvToRgbChannels({ h: hue, s: saturation, v: brightness }));
    
      if (colorPopoverCanvas) {
        colorPopoverCanvas.style.setProperty("--picker-hue", String(hue));
        colorPopoverCanvas.style.setProperty("--picker-sat", `${saturation}%`);
        colorPopoverCanvas.style.setProperty("--picker-val", `${brightness}%`);
      }
    
      if (colorPopoverHue) {
        colorPopoverHue.style.setProperty("--picker-hue-position", `${(hue / 360) * 100}%`);
        colorPopoverHue.setAttribute("aria-valuenow", `${Math.round(hue)}`);
        colorPopoverHue.setAttribute("aria-valuetext", `${Math.round(hue)} degrees`);
      }
    
      if (colorPopoverSwatch) {
        colorPopoverSwatch.style.background = normalizedColor;
      }
    
      if (colorPopoverHexInput) {
        colorPopoverHexInput.value = normalizedColor;
        colorPopoverHexInput.classList.remove("is-invalid");
      }
    
      if (colorPopoverRgbInput) {
        colorPopoverRgbInput.value = hexToRgbString(normalizedColor);
        colorPopoverRgbInput.classList.remove("is-invalid");
      }
    }
    
    function setColorPopoverStateFromHsv(hsvState) {
      if (!activeColorPopover) return;
    
      const nextState = {
        h: clampNumber(Number(hsvState.h) || 0, 0, 360),
        s: clampNumber(Number(hsvState.s) || 0, 0, 100),
        v: clampNumber(Number(hsvState.v) || 0, 0, 100),
      };
      const nextColor = rgbChannelsToHex(hsvToRgbChannels(nextState));
    
      activeColorPopover.h = nextState.h;
      activeColorPopover.s = nextState.s;
      activeColorPopover.v = nextState.v;
      activeColorPopover.value = nextColor;
    
      syncColorPopoverUi(nextState, nextColor);
    }
    
    function syncColorPopoverFields(colorValue) {
      const normalizedColor = normalizeColorValue(colorValue);
      if (!normalizedColor) return;
    
      const hsvState = hexToHsv(normalizedColor);
      if (!hsvState) return;
    
      if (activeColorPopover) {
        activeColorPopover.h = hsvState.h;
        activeColorPopover.s = hsvState.s;
        activeColorPopover.v = hsvState.v;
        activeColorPopover.value = normalizedColor;
      }
    
      syncColorPopoverUi(hsvState, normalizedColor);
    }
    
    function updateColorPopoverFromRawValue(rawValue, sourceInput = null) {
      const normalizedColor = normalizeColorValue(rawValue);
      if (!normalizedColor) {
        setColorPopoverInvalidState(sourceInput, true);
        return false;
      }
    
      syncColorPopoverFields(normalizedColor);
      if (sourceInput) {
        sourceInput.classList.remove("is-invalid");
      }
      return true;
    }
    
    function positionColorPopover(triggerButton) {
      if (!colorPopover || colorPopover.hidden || !topbar || !triggerButton) return;
    
      const topbarRect = topbar.getBoundingClientRect();
      const triggerRect = triggerButton.getBoundingClientRect();
      const popoverWidth = colorPopover.offsetWidth;
      const top = triggerRect.bottom - topbarRect.top + 8;
      const maxLeft = Math.max(12, topbarRect.width - popoverWidth - 12);
      const left = Math.min(Math.max(12, triggerRect.left - topbarRect.left), maxLeft);
    
      colorPopover.style.top = `${top}px`;
      colorPopover.style.left = `${left}px`;
    }
    
    function closeColorPopover({ restoreFocus = false } = {}) {
      if (!colorPopover) return;
    
      colorPopover.hidden = true;
      colorPopover.setAttribute("aria-hidden", "true");
      colorPopover.style.removeProperty("top");
      colorPopover.style.removeProperty("left");
      colorPopoverHexInput?.classList.remove("is-invalid");
      colorPopoverRgbInput?.classList.remove("is-invalid");
      if (colorPopoverClearButton) {
        colorPopoverClearButton.hidden = true;
      }
    
      if (restoreFocus) {
        activeColorPopover?.triggerButton?.focus();
      }
    
      activeColorPopover = null;
    }
    
    function openColorPopover(triggerButton, colorType) {
      if (!colorPopover) return;
    
      const isTextColor = colorType === "foreColor";
      const currentColor = normalizeColorValue(isTextColor ? textColorInput?.value : highlightColorInput?.value)
        || (isTextColor ? "#232629" : "#fff0bf");
      const currentHsv = hexToHsv(currentColor) || { h: 0, s: 0, v: 0 };
    
      saveSelection();
      activeColorPopover = {
        colorType,
        triggerButton,
        value: currentColor,
        h: currentHsv.h,
        s: currentHsv.s,
        v: currentHsv.v,
        label: isTextColor ? t("color.textColor") : t("color.backgroundColor"),
        styleProperty: isTextColor ? "color" : "backgroundColor",
        input: isTextColor ? textColorInput : highlightColorInput,
        chip: isTextColor ? textColorChip : highlightColorChip,
      };
    
      colorPopoverTitle.textContent = activeColorPopover.label;
      if (colorPopoverClearButton) {
        colorPopoverClearButton.hidden = isTextColor;
      }
      colorPopover.hidden = false;
      colorPopover.setAttribute("aria-hidden", "false");
      syncColorPopoverFields(currentColor);
      requestAnimationFrame(() => {
        positionColorPopover(triggerButton);
      });
    }
    
    function updateColorPopoverCanvasFromPointer(event) {
      if (!activeColorPopover || !colorPopoverCanvas) return;
    
      const rect = colorPopoverCanvas.getBoundingClientRect();
      const offsetX = clampNumber(event.clientX - rect.left, 0, rect.width);
      const offsetY = clampNumber(event.clientY - rect.top, 0, rect.height);
    
      setColorPopoverStateFromHsv({
        h: activeColorPopover.h,
        s: rect.width ? (offsetX / rect.width) * 100 : activeColorPopover.s,
        v: rect.height ? 100 - (offsetY / rect.height) * 100 : activeColorPopover.v,
      });
    }
    
    function updateColorPopoverHueFromPointer(event) {
      if (!activeColorPopover || !colorPopoverHue) return;
    
      const rect = colorPopoverHue.getBoundingClientRect();
      const offsetY = clampNumber(event.clientY - rect.top, 0, rect.height);
    
      setColorPopoverStateFromHsv({
        h: rect.height ? (offsetY / rect.height) * 360 : activeColorPopover.h,
        s: activeColorPopover.s,
        v: activeColorPopover.v,
      });
    }
    
    function applyColorPopover() {
      if (!activeColorPopover) return;

      let applied = false;
      if (
        activeColorPopover.colorType === "foreColor"
        && !editingTableCell
        && getTableStyleTargetCells().length
      ) {
        const normalizedColor = normalizeColorValue(activeColorPopover.value);
        if (normalizedColor) {
          if (activeColorPopover.input) activeColorPopover.input.value = normalizedColor;
          updateColorChip(activeColorPopover.chip, normalizedColor);
          applied = applyTableSelectionStyle("color", normalizedColor);
        }
      } else {
        applied = applyColorSelection(
          activeColorPopover.styleProperty,
          activeColorPopover.value,
          activeColorPopover.input,
          activeColorPopover.chip,
        );
      }
    
      if (!applied) {
        return;
      }
    
      closeColorPopover();
    }
    
    function clearColorPopoverBackground() {
      if (!activeColorPopover || activeColorPopover.colorType !== "hiliteColor") return;
    
      const cleared = clearSelectionInlineStyle("backgroundColor");
      if (!cleared) return;
    
      closeColorPopover();
    }
    
    function openModal({ title, description, fields, submitLabel = t("common.apply"), onSubmit }) {
      saveSelection();
      modalTitle.textContent = title;
      modalDescription.textContent = description || "";
      modalForm.innerHTML = "";
    
      fields.forEach((field) => {
        const wrapper = document.createElement("div");
        wrapper.className = "modal-field";

        if (field.type === "imageWidthFit") {
          const wName = field.widthName || "width";
          const fitName = field.fitName || "fitViewport";
          const row = document.createElement("div");
          row.className = "modal-field__image-width-fit";

          const wLabel = document.createElement("label");
          wLabel.setAttribute("for", `field-${wName}`);
          wLabel.textContent = field.label || t("common.widthPx");
          row.appendChild(wLabel);

          const wInput = document.createElement("input");
          wInput.type = "number";
          wInput.id = `field-${wName}`;
          wInput.name = wName;
          if (field.min != null) wInput.min = String(field.min);
          if (field.max != null) wInput.max = String(field.max);
          if (field.step != null) wInput.step = String(field.step);
          if (field.value != null) wInput.value = field.value;
          if (field.widthDisabled) wInput.disabled = true;
          row.appendChild(wInput);

          const fitWrap = document.createElement("label");
          fitWrap.className = "modal-field__checkbox-inline";
          const cb = document.createElement("input");
          cb.type = "checkbox";
          cb.name = fitName;
          cb.id = `field-${fitName}`;
          cb.checked = Boolean(field.fitValue);
          fitWrap.appendChild(cb);
          const fitSpan = document.createElement("span");
          fitSpan.textContent = field.fitLabel || t("common.fitViewport");
          fitWrap.appendChild(fitSpan);
          row.appendChild(fitWrap);

          cb.addEventListener("change", () => {
            wInput.disabled = Boolean(cb.checked);
            if (cb.checked) {
              wInput.value = "";
            }
          });

          wrapper.appendChild(row);
          if (field.hint) {
            const hint = document.createElement("div");
            hint.className = "modal-hint";
            hint.textContent = field.hint;
            wrapper.appendChild(hint);
          }
          modalForm.appendChild(wrapper);
          return;
        }

        const label = document.createElement("label");
        label.setAttribute("for", `field-${field.name}`);
        label.textContent = field.label;
        wrapper.appendChild(label);
    
        let input;
    
        if (field.type === "textarea") {
          input = document.createElement("textarea");
        } else if (field.type === "checkbox") {
          input = document.createElement("input");
          input.type = "checkbox";
        } else if (field.type === "select") {
          input = document.createElement("select");
          field.options.forEach((option) => {
            const element = document.createElement("option");
            element.value = option.value;
            element.textContent = option.label;
            if (field.value === option.value) {
              element.selected = true;
            }
            input.appendChild(element);
          });
        } else {
          input = document.createElement("input");
          input.type = field.type || "text";
        }
    
        input.id = `field-${field.name}`;
        input.name = field.name;
    
        if (field.placeholder) input.placeholder = field.placeholder;
        if (field.value != null && field.type !== "select" && field.type !== "checkbox") input.value = field.value;
        if (field.value != null && field.type === "checkbox") input.checked = Boolean(field.value);
        if (field.min != null) input.min = String(field.min);
        if (field.max != null) input.max = String(field.max);
        if (field.step != null) input.step = String(field.step);
        if (field.accept) input.accept = field.accept;
        if (field.multiple) input.multiple = true;
        if (field.rows && field.type === "textarea") input.rows = field.rows;
        if (field.required) input.required = true;
    
        wrapper.appendChild(input);

        if (field.type === "file") {
          const clearBtn = document.createElement("button");
          clearBtn.type = "button";
          clearBtn.className = "ghost-button ghost-button--tiny modal-field__file-clear";
          clearBtn.textContent = t("common.fileClear");
          clearBtn.addEventListener("click", (e) => {
            e.preventDefault();
            input.value = "";
            // #region agent log
            fetch("http://127.0.0.1:7409/ingest/a6c37aa4-5362-4649-b46c-eb957ab3d12b", {
              method: "POST",
              headers: { "Content-Type": "application/json", "X-Debug-Session-Id": "6cf66e" },
              body: JSON.stringify({
                sessionId: "6cf66e",
                location: "openModal:fileClear",
                message: "file input cleared",
                data: { hypothesisId: "H-modal", fieldName: field.name },
                timestamp: Date.now(),
              }),
            }).catch(() => {});
            // #endregion
          });
          wrapper.appendChild(clearBtn);
        }
    
        if (field.hint) {
          const hint = document.createElement("div");
          hint.className = "modal-hint";
          hint.textContent = field.hint;
          wrapper.appendChild(hint);
        }
    
        modalForm.appendChild(wrapper);
      });
    
      const actions = document.createElement("div");
      actions.className = "modal-actions";
      actions.innerHTML = `
        <button class="ghost-button" type="button" data-modal-close>${escapeHtml(t("common.cancel"))}</button>
        <button class="primary-button" type="submit">${submitLabel}</button>
      `;
      modalForm.appendChild(actions);
    
      modalBackdrop.hidden = false;
    
      const firstFocusable = modalForm.querySelector(
        "input:not([disabled]):not([type='hidden']), textarea:not([disabled]), select:not([disabled])",
      );
      if (firstFocusable) firstFocusable.focus();
    
      modalForm.onsubmit = async (event) => {
        event.preventDefault();
    
        const formData = new FormData(modalForm);
        const values = {};
        fields.forEach((field) => {
          if (field.type === "imageWidthFit") {
            const wName = field.widthName || "width";
            const fitName = field.fitName || "fitViewport";
            const wInput = modalForm.querySelector(`[name="${wName}"]`);
            const cb = modalForm.querySelector(`[name="${fitName}"]`);
            values[wName] = wInput?.disabled ? "" : formData.get(wName)?.toString().trim() || "";
            values[fitName] = Boolean(cb?.checked);
            return;
          }
          const input = modalForm.querySelector(`[name="${field.name}"]`);
          if (field.type === "file") {
            values[field.name] = field.multiple ? Array.from(input.files || []) : input.files[0] || null;
          } else if (field.type === "checkbox") {
            values[field.name] = Boolean(input.checked);
          } else {
            values[field.name] = formData.get(field.name)?.toString().trim() || "";
          }
        });
    
        await onSubmit(values);
        closeModal();
      };
    }
    
    function closeModal() {
      modalBackdrop.hidden = true;
      modalForm.innerHTML = "";
      modalForm.onsubmit = null;
      restoreSelection();
    }
    
    function openJsonPreviewModal(payload) {
      saveSelection();
      modalTitle.textContent = t("modal.jsonPreviewTitle");
      modalDescription.textContent = t("modal.jsonPreviewDescription");
      modalForm.innerHTML = `
        <div class="modal-field">
          <label for="editorJsonOutput">${escapeHtml(t("common.json"))}</label>
          <textarea id="editorJsonOutput" class="json-preview" readonly spellcheck="false"></textarea>
        </div>
        <div class="modal-actions">
          <button class="primary-button" type="button" data-modal-close>${escapeHtml(t("common.close"))}</button>
        </div>
      `;
      modalForm.onsubmit = null;
      modalBackdrop.hidden = false;
    
      const output = modalForm.querySelector("#editorJsonOutput");
      if (output) {
        output.value = JSON.stringify(payload, null, 2);
        output.focus();
        output.select();
      }
    }
    
    function clearEditorContent() {
      setEditingTableCell(null);
      clearManualTableSelection();
      refreshTableSelectionState();
      setActiveTableCell(null);
      hideMediaContextMenus();
      editor.innerHTML = "";
      ensureEditableSurface();
      placeCaretAtEnd();
      syncAll();
    }

    function emitEditorPayloadSnapshot() {
      const payload = buildEditorJsonPayload();
      notifyEasyEditorHost("payload", { payload });
      return payload;
    }

    function setEditorHtmlContent(html = "") {
      setEditingTableCell(null);
      clearManualTableSelection();
      refreshTableSelectionState();
      setActiveTableCell(null);
      hideMediaContextMenus();
      editor.innerHTML = typeof html === "string" ? html : String(html ?? "");
      ensureEditableSurface();
      placeCaretAtEnd();
      syncAll();
      return emitEditorPayloadSnapshot();
    }
    
    function emitEditorSave({ openPreview = easyEditorRuntimeConfig.previewOnSave, batchId = "" } = {}) {
      normalizeEditorForSave();
      const payload = buildEditorJsonPayload();
      notifyEasyEditorHost("save", { payload, batchId });
    
      if (openPreview) {
        openJsonPreviewModal(payload);
      }
    
      return payload;
    }
    
    function emitEditorCancel({ skipConfirm = false, batchId = "" } = {}) {
      const shouldClear = skipConfirm || window.confirm(t("host.singleCancelConfirm"));
      if (!shouldClear) {
        return false;
      }
    
      clearEditorContent();
      notifyEasyEditorHost("cancel", {
        batchId,
        payload: {
          editorId: easyEditorRuntimeConfig.editorId,
        },
      });
    
      return true;
    }
    
    function createParagraphSpacer() {
      const paragraph = document.createElement("p");
      paragraph.innerHTML = "<br>";
      return paragraph;
    }

    function parseInteger(value, fallback) {
      const numeric = Number.parseInt(String(value ?? ""), 10);
      return Number.isFinite(numeric) ? numeric : fallback;
    }

    function clampNumber(value, min, max, fallback) {
      const numeric = Number(value);
      if (!Number.isFinite(numeric)) return fallback;
      return Math.min(max, Math.max(min, numeric));
    }

    function normalizeColorOrEmpty(value) {
      return normalizeColorValue(value) || "";
    }

    function getClosestEditableElement(node) {
      if (!node) return null;
      return node.nodeType === Node.TEXT_NODE ? node.parentElement : node;
    }

    function getCurrentReferenceElement() {
      return getClosestEditableElement(getRangeReferenceNode(getCurrentRange()));
    }

    function getNearestTableCell(node = getCurrentReferenceElement()) {
      return node?.closest?.("th, td") || null;
    }

    function getNearestTableBlock(node = getCurrentReferenceElement()) {
      return node?.closest?.(".table-block, .table-wrap") || null;
    }

    function getNearestImageBlock(node = getCurrentReferenceElement()) {
      if (!node?.closest) return null;
      const item = node.closest("figure.image-gallery__item");
      if (item) {
        return item;
      }
      return node.closest("figure.image-block") || null;
    }

    function getNearestVideoEmbed(node = getCurrentReferenceElement()) {
      return node?.closest?.(".embed-block.ee-block-video") || null;
    }

    function getNearestAttachmentCard(node = getCurrentReferenceElement()) {
      return node?.closest?.(".attachment-card") || null;
    }

    function hideContextToolbar(toolbar) {
      if (!toolbar) return;
      toolbar.hidden = true;
      toolbar.style.top = "";
      toolbar.style.left = "";
    }

    function positionContextToolbar(toolbar, targetRect) {
      if (!toolbar || !targetRect) return;
      toolbar.hidden = false;
      const width = toolbar.offsetWidth || 320;
      const height = toolbar.offsetHeight || 40;
      const left = Math.max(12, Math.min(targetRect.left, window.innerWidth - width - 12));
      const top = Math.max(12, targetRect.top - height - 10);
      toolbar.style.left = `${left}px`;
      toolbar.style.top = `${top}px`;
    }

    function setActiveTableCell(cell) {
      if (activeTableCell && activeTableCell !== cell) {
        activeTableCell.classList.remove("is-active-cell");
      }
      activeTableCell = cell || null;
      activeTableCell?.classList?.add("is-active-cell");
      syncSelectedTableCellHighlights();
    }

    function placeCaretInsideTableCell(cell, collapseToEnd = true) {
      if (!cell) return;
      editor.focus();
      const selection = getEditorSelection();
      if (!selection) return;
      const range = document.createRange();
      range.selectNodeContents(cell);
      range.collapse(Boolean(collapseToEnd));
      selection.removeAllRanges();
      selection.addRange(range);
      saveSelection();
    }

    function syncTableCellEditability() {
      if (editingTableCell && !editor.contains(editingTableCell)) {
        editingTableCell = null;
      }

      editor.querySelectorAll(".table-wrap td, .table-wrap th").forEach((cell) => {
        const isEditing = cell === editingTableCell;
        cell.setAttribute("contenteditable", isEditing ? "true" : "false");
        cell.classList.toggle("is-editing-cell", isEditing);
      });
    }

    function setEditingTableCell(cell, { focus = false, collapseToEnd = true } = {}) {
      editingTableCell = cell?.closest?.(".table-wrap td, .table-wrap th") || null;
      syncTableCellEditability();

      if (editingTableCell) {
        clearManualTableSelection();
        setActiveTableCell(editingTableCell);
        if (focus) {
          placeCaretInsideTableCell(editingTableCell, collapseToEnd);
        }
      }
    }

    function computeSelectedTableCellsFromCurrentSelection() {
      return [];
    }

    function computeTableCellsBetween(startCell, endCell) {
      const table = startCell?.closest?.("table");
      if (!table || endCell?.closest?.("table") !== table) {
        return [];
      }

      const matrixData = buildTableMatrix(table);
      const startInfo = matrixData.infoMap.get(startCell);
      const endInfo = matrixData.infoMap.get(endCell);
      if (!startInfo || !endInfo) {
        return [];
      }

      const rowMin = Math.min(startInfo.rowIndex, endInfo.rowIndex);
      const rowMax = Math.max(startInfo.rowIndex + startInfo.rowSpan - 1, endInfo.rowIndex + endInfo.rowSpan - 1);
      const colMin = Math.min(startInfo.colIndex, endInfo.colIndex);
      const colMax = Math.max(startInfo.colIndex + startInfo.colSpan - 1, endInfo.colIndex + endInfo.colSpan - 1);
      const selectedInfos = [];
      const seen = new Set();

      for (let rowIndex = rowMin; rowIndex <= rowMax; rowIndex += 1) {
        for (let colIndex = colMin; colIndex <= colMax; colIndex += 1) {
          const entry = matrixData.matrix[rowIndex]?.[colIndex];
          if (!entry?.cell || seen.has(entry.cell)) continue;
          seen.add(entry.cell);
          const info = matrixData.infoMap.get(entry.cell);
          if (info) {
            selectedInfos.push(info);
          }
        }
      }

      selectedInfos.sort((leftInfo, rightInfo) => {
        if (leftInfo.rowIndex !== rightInfo.rowIndex) {
          return leftInfo.rowIndex - rightInfo.rowIndex;
        }
        return leftInfo.colIndex - rightInfo.colIndex;
      });

      return selectedInfos.map((info) => info.cell);
    }

    function refreshTableSelectionState() {
      const computedCells = computeSelectedTableCellsFromCurrentSelection();
      if (computedCells.length > 1) {
        hasManualTableSelection = false;
        selectedTableCells = computedCells;
      } else if (!hasManualTableSelection) {
        selectedTableCells = [];
      }
      syncSelectedTableCellHighlights();
    }

    function syncSelectedTableCellHighlights() {
      editor.querySelectorAll(".table-wrap.has-multi-selection, .table-wrap.has-manual-selection").forEach((block) => {
        block.classList.remove("has-multi-selection", "has-manual-selection");
      });
      editor.querySelectorAll("th.is-selected-cell, td.is-selected-cell").forEach((cell) => {
        cell.classList.remove("is-selected-cell");
      });

      selectedTableCells.forEach((cell) => {
        cell?.classList?.add("is-selected-cell");
      });

      if (selectedTableCells.length) {
        const tableBlock = getNearestTableBlock(selectedTableCells[0]);
        tableBlock?.classList?.add("has-multi-selection");
        if (hasManualTableSelection) {
          tableBlock?.classList?.add("has-manual-selection");
        }
      }

      activeTableCell?.classList?.add("is-active-cell");
    }

    function clearManualTableSelection() {
      hasManualTableSelection = false;
      selectedTableCells = [];
      editor.classList.remove("is-table-cell-selecting");
      syncSelectedTableCellHighlights();
    }

    function normalizeTableCellList(cells) {
      const uniqueCells = Array.from(new Set((cells || []).filter(Boolean)));
      if (!uniqueCells.length) return [];

      const table = uniqueCells[0].closest?.("table");
      if (!table) return uniqueCells;

      const matrixData = buildTableMatrix(table);
      return uniqueCells
        .map((cell) => matrixData.infoMap.get(cell))
        .filter(Boolean)
        .sort((leftInfo, rightInfo) => {
          if (leftInfo.rowIndex !== rightInfo.rowIndex) {
            return leftInfo.rowIndex - rightInfo.rowIndex;
          }
          return leftInfo.colIndex - rightInfo.colIndex;
        })
        .map((info) => info.cell);
    }

    function getTableCellFromPointerEvent(event) {
      const pointerStack = document.elementsFromPoint?.(event.clientX, event.clientY) || [];
      for (const pointerNode of pointerStack) {
        const stackedCell = getNearestTableCell(pointerNode);
        if (stackedCell) {
          return stackedCell;
        }
      }

      const pointerTarget = document.elementFromPoint?.(event.clientX, event.clientY);
      return getNearestTableCell(pointerTarget) || getNearestTableCell(event.target);
    }

    function isPointInsideRect(x, y, rect, paddingX = 0, paddingY = 0) {
      if (!rect) return false;
      return x >= rect.left - paddingX
        && x <= rect.right + paddingX
        && y >= rect.top - paddingY
        && y <= rect.bottom + paddingY;
    }

    function isPointerOverCellText(event, cell) {
      if (!cell) return false;
      const text = stripZeroWidthCharacters(cell.textContent || "").trim();
      if (!text) return false;

      const range = document.createRange();
      range.selectNodeContents(cell);
      const rects = Array.from(range.getClientRects() || []).filter((rect) => rect.width > 0 && rect.height > 0);
      range.detach?.();

      return rects.some((rect) => isPointInsideRect(event.clientX, event.clientY, rect, 10, 8));
    }

    function beginTableCellDragSelection(event, cell) {
      if (event.button !== 0 || !cell) return;
      tableTextSelectionState = null;
      tableCellDragState = {
        pointerId: event.pointerId,
        startCell: cell,
        currentCell: cell,
        visitedCells: [cell],
        startX: event.clientX,
        startY: event.clientY,
        isSelectingCells: false,
      };
    }

    

    function updateTableCellDragSelection(event) {
      if (!tableCellDragState || tableResizeState) return;
      if (event.pointerId != null && tableCellDragState.pointerId != null && event.pointerId !== tableCellDragState.pointerId) {
        return;
      }
      if ((event.buttons & 1) !== 1) return;

      const hoveredCell = getTableCellFromPointerEvent(event);
      if (!hoveredCell || hoveredCell.closest("table") !== tableCellDragState.startCell.closest("table")) {
        return;
      }

      tableCellDragState.currentCell = hoveredCell;
      const movedEnough = Math.abs(event.clientX - tableCellDragState.startX) > 4
        || Math.abs(event.clientY - tableCellDragState.startY) > 4;

      if (!tableCellDragState.isSelectingCells) {
        if (!movedEnough || hoveredCell === tableCellDragState.startCell) {
          return;
        }
        tableCellDragState.isSelectingCells = true;
        editor.classList.add("is-table-cell-selecting");
      }

      const nextSelectedCells = computeTableCellsBetween(tableCellDragState.startCell, hoveredCell);
      hasManualTableSelection = nextSelectedCells.length > 1;
      selectedTableCells = hasManualTableSelection ? nextSelectedCells : [];
      const selection = getEditorSelection();
      selection?.removeAllRanges();
      savedRange = null;
      setActiveTableCell(hoveredCell);
      syncContextToolbars();
      event.preventDefault();
    }

    

    function finishTableCellDragSelection(event) {
      if (!tableCellDragState) return false;

      if (tableCellDragState.isSelectingCells) {
        const endCell = (event ? getTableCellFromPointerEvent(event) : null) || tableCellDragState.currentCell || tableCellDragState.startCell;
        const nextSelectedCells = endCell
          ? computeTableCellsBetween(tableCellDragState.startCell, endCell)
          : [];
        const fallbackSelectedCells = selectedTableCells.length > 1
          ? normalizeTableCellList(selectedTableCells)
          : [];
        const finalSelectedCells = nextSelectedCells.length > 1
          ? nextSelectedCells
          : fallbackSelectedCells;
        hasManualTableSelection = finalSelectedCells.length > 1;
        selectedTableCells = hasManualTableSelection ? finalSelectedCells : [];
        if (hasManualTableSelection) {
          suppressTableSelectionSyncUntil = Date.now() + 250;
          ignoreNextTableClickAfterDrag = true;
        }
        setActiveTableCell(endCell || finalSelectedCells.at(-1) || tableCellDragState.startCell);
        syncContextToolbars();
      }

      const handled = tableCellDragState.isSelectingCells;
      tableCellDragState = null;
      editor.classList.remove("is-table-cell-selecting");
      return handled;
    }

    

    function setActiveImageBlock(block) {
      if (activeImageBlock && activeImageBlock !== block) {
        activeImageBlock.classList.remove("is-active-block");
      }
      activeImageBlock = block || null;
      activeImageBlock?.classList?.add("is-active-block");
    }

    function setActiveVideoBlock(block) {
      if (activeVideoBlock && activeVideoBlock !== block) {
        activeVideoBlock.classList.remove("is-active-block");
      }
      activeVideoBlock = block || null;
      activeVideoBlock?.classList?.add("is-active-block");
    }

    function setActiveFileBlock(block) {
      if (activeFileBlock && activeFileBlock !== block) {
        activeFileBlock.classList.remove("is-active-block");
      }
      activeFileBlock = block || null;
      activeFileBlock?.classList?.add("is-active-block");
    }

    

    function updateImageActionState() {
      if (!imageContextToolbar) return;
      imageContextToolbar.querySelectorAll("[data-image-action]").forEach((button) => {
        button.disabled = !activeImageBlock;
      });
    }

    function updateVideoActionState() {
      if (!videoContextToolbar) return;
      videoContextToolbar.querySelectorAll("[data-video-action]").forEach((button) => {
        button.disabled = !activeVideoBlock;
      });
    }

    function updateFileActionState() {
      if (!fileContextToolbar) return;
      fileContextToolbar.querySelectorAll("[data-file-action]").forEach((button) => {
        button.disabled = !activeFileBlock;
      });
    }

    

    function placeCaretAfterNode(node) {
      if (!node?.parentNode) return;
      const range = document.createRange();
      range.setStartAfter(node);
      range.collapse(true);
      const selection = getEditorSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      saveSelection();
      editor.focus();
    }

    function insertBlockAfterReference(referenceNode, ...nodes) {
      if (!referenceNode?.parentNode) return false;
      const fragment = document.createDocumentFragment();
      nodes.filter(Boolean).forEach((node) => fragment.appendChild(node));
      referenceNode.parentNode.insertBefore(fragment, referenceNode.nextSibling);
      const lastNode = nodes.filter(Boolean).at(-1);
      if (lastNode) {
        placeCaretAfterNode(lastNode);
      }
      return true;
    }

    function ensureTableColGroup(table) {
      if (!table) return null;
      const firstRow = table.querySelector("tr");
      if (!firstRow) return null;

      let colgroup = table.querySelector("colgroup");
      if (!colgroup) {
        colgroup = document.createElement("colgroup");
        table.insertBefore(colgroup, table.firstChild);
      }

      const totalColumns = Array.from(firstRow.children).reduce((count, cell) => {
        return count + Math.max(1, parseInteger(cell.getAttribute("colspan"), 1));
      }, 0);

      while (colgroup.children.length < totalColumns) {
        const col = document.createElement("col");
        col.style.width = "160px";
        colgroup.appendChild(col);
      }

      while (colgroup.children.length > totalColumns) {
        colgroup.removeChild(colgroup.lastElementChild);
      }

      return colgroup;
    }

    function getResizableCellFromPointerEvent(event) {
      const cell = event.target?.closest?.("th, td");
      if (!cell || !editor.contains(cell)) return null;
      const rect = cell.getBoundingClientRect();
      const nearRight = rect.right - event.clientX <= 8 && event.clientY >= rect.top + 8 && event.clientY <= rect.bottom - 8;
      const nearBottom = rect.bottom - event.clientY <= 8 && event.clientX >= rect.left + 8 && event.clientX <= rect.right - 8;
      if (!nearRight && !nearBottom) return null;
      if (nearRight && nearBottom) {
        return {
          cell,
          axis: rect.right - event.clientX <= rect.bottom - event.clientY ? "col" : "row",
        };
      }
      return {
        cell,
        axis: nearRight ? "col" : "row",
      };
    }

    function updateTableResizeCursor(event) {
      const bodyStyle = window.document?.body?.style || document.body?.style || null;
      editor.querySelectorAll(".is-resize-col-hover, .is-resize-row-hover").forEach((cell) => {
        cell.classList.remove("is-resize-col-hover", "is-resize-row-hover");
      });
      if (tableResizeState) return;
      const resizeTarget = getResizableCellFromPointerEvent(event);
      if (!resizeTarget) {
        editor.style.cursor = "";
        if (bodyStyle) bodyStyle.cursor = "";
        return;
      }
      const nextCursor = resizeTarget.axis === "row" ? "row-resize" : "col-resize";
      resizeTarget.cell.classList.add(
        resizeTarget.axis === "row" ? "is-resize-row-hover" : "is-resize-col-hover",
      );
      editor.style.cursor = nextCursor;
      if (bodyStyle) bodyStyle.cursor = nextCursor;
    }

    

    

    

    

    

    

    

    

    

    

    

    function getTableCellTextStyleLayer(cell, { create = false } = {}) {
      if (!(cell instanceof Element)) return null;
      const existingLayer = Array.from(cell.children).find((child) => child.classList?.contains("table-cell-text-style-layer"));
      if (existingLayer) return existingLayer;
      if (!create) return null;

      const layer = document.createElement("span");
      layer.className = "table-cell-text-style-layer";
      while (cell.firstChild) {
        layer.appendChild(cell.firstChild);
      }
      cell.appendChild(layer);
      return layer;
    }

    function getTableCellTypographySource(cell) {
      return getTableCellTextStyleLayer(cell) || cell;
    }

    

    

    

    

    

    

    

    

    

    

    

    

    

    

    

    function insertTableBlockAtCurrentContext(block) {
      const currentTable = getNearestTableBlock();
      if (currentTable) {
        insertBlockAfterReference(currentTable, block, createParagraphSpacer());
      } else {
        insertNodeAtSelection(block);
        insertNodeAtSelection(createParagraphSpacer());
      }
    }

    const IMAGE_SINGLE_WIDTH_MIN = 80;
    const IMAGE_SINGLE_WIDTH_MAX = 2000;
    /** 삽입 직후에만 적용되는 표시 상한(px). 이미지 설정에서 한 번이라도 적용하면 제거됨 */
    const INITIAL_IMAGE_DISPLAY_MAX_PX = 500;

    function markInitialImageDisplayMax(figure) {
      if (!figure) return;
      const v = String(INITIAL_IMAGE_DISPLAY_MAX_PX);
      figure.dataset.eeInitialMax = v;
      figure.setAttribute("data-ee-initial-max", v);
      /* 인라인 !important — 갤러리 flex·[data-item-width-px] 등보다 확실히 우선 */
      figure.style.setProperty("max-width", `${INITIAL_IMAGE_DISPLAY_MAX_PX}px`, "important");
    }

    function clearInitialImageDisplayMax(figure) {
      if (!figure) return;
      delete figure.dataset.eeInitialMax;
      figure.removeAttribute("data-ee-initial-max");
      figure.style.removeProperty("max-width");
      figure.style.removeProperty("width");
    }

    const GALLERY_BLOCK_WIDTH_MIN = 200;
    const GALLERY_BLOCK_WIDTH_MAX = 2000;
    const GALLERY_ITEM_WIDTH_MIN = 80;
    /** 갤러리 각 장의 px 너비 상한 — 단일 이미지(IMAGE_SINGLE_WIDTH_MAX)와 동일 */
    const GALLERY_ITEM_WIDTH_MAX = IMAGE_SINGLE_WIDTH_MAX;
    const DEFAULT_GALLERY_BLOCK_WIDTH_PX = 720;
    const DEFAULT_GALLERY_ITEM_WIDTH_PX = 280;

    function isAutoImageWidth(value) {
      if (value === null || value === undefined) return true;
      const s = String(value).trim().toLowerCase();
      return s === "" || s === "auto";
    }

    function getEditorContentWidthForImage(block) {
      const surface = block?.closest?.(".editor, .easy-editor-content");
      return Math.max(1, surface?.clientWidth || 800);
    }

    function legacyPercentToContentPx(block, percent) {
      const ew = getEditorContentWidthForImage(block);
      return Math.round((Number(percent) / 100) * ew);
    }

    function normalizeWidthPx(value, min, max, fallbackPx) {
      if (isAutoImageWidth(value)) return "auto";
      const n = Number(value);
      if (!Number.isFinite(n)) return "auto";
      return clampNumber(Math.round(n), min, max, fallbackPx);
    }

    function migrateLegacyImageWidthDataset(block) {
      if (!block) return;
      if (block.matches("figure.image-gallery__item")) {
        migrateLegacyGalleryItemWidth(block);
        return;
      }
      if (block.matches("figure.image-block") && block.dataset.widthFit === "true") {
        return;
      }
      if (block.dataset.widthPx !== undefined && String(block.dataset.widthPx).trim() !== "") {
        delete block.dataset.width;
        if (block.style?.width && /%/.test(block.style.width)) {
          block.style.width = "";
        }
        return;
      }
      const legacy = block.dataset.width;
      const sw = block.style?.width || "";
      let percent = null;
      if (legacy === "auto") {
        block.dataset.widthPx = "auto";
      } else if (legacy !== undefined && legacy !== null && String(legacy).trim() !== "") {
        const n = Number(legacy);
        if (Number.isFinite(n)) {
          percent = n;
        }
      }
      if (percent == null && /%/.test(sw)) {
        const n = parseFloat(sw);
        if (Number.isFinite(n)) {
          percent = n;
        }
      }
      if (percent != null) {
        const px = legacyPercentToContentPx(block, percent);
        const clamped =
          block.matches(".image-gallery")
            ? clampNumber(px, GALLERY_BLOCK_WIDTH_MIN, GALLERY_BLOCK_WIDTH_MAX, DEFAULT_GALLERY_BLOCK_WIDTH_PX)
            : clampNumber(px, IMAGE_SINGLE_WIDTH_MIN, IMAGE_SINGLE_WIDTH_MAX, 640);
        block.dataset.widthPx = String(clamped);
      } else if (block.dataset.widthPx === undefined) {
        block.dataset.widthPx = "auto";
      }
      delete block.dataset.width;
      if (block.style?.width && /%/.test(block.style.width)) {
        block.style.width = "";
      }
    }

    function migrateLegacyGalleryItemWidth(itemFigure) {
      if (!itemFigure?.matches?.("figure.image-block.image-gallery__item")) return;
      if (itemFigure.dataset.widthFit === "true") {
        return;
      }
      if (itemFigure.dataset.itemWidthPx !== undefined && String(itemFigure.dataset.itemWidthPx).trim() !== "") {
        return;
      }
      const sw = itemFigure.style?.width || "";
      if (sw && /px/i.test(sw)) {
        const n = parseFloat(sw);
        if (Number.isFinite(n)) {
          itemFigure.dataset.itemWidthPx = String(
            clampNumber(Math.round(n), GALLERY_ITEM_WIDTH_MIN, GALLERY_ITEM_WIDTH_MAX, DEFAULT_GALLERY_ITEM_WIDTH_PX),
          );
          return;
        }
      }
      /* 삽입 직후 500px 한도(data-ee-initial-max)만 있고 itemWidthPx가 비어 있으면 기본 280을 넣지 않음 — apply가 숫자로 처리되며 초기 한도가 풀림 */
      if (itemFigure.dataset.eeInitialMax) {
        return;
      }
      itemFigure.dataset.itemWidthPx = String(DEFAULT_GALLERY_ITEM_WIDTH_PX);
    }

    function ensureImageBlockPxMigrated(block) {
      if (!block) return;
      if (block.matches(".image-gallery")) {
        migrateLegacyImageWidthDataset(block);
        block.dataset.widthPx = "auto";
        block.style.width = "";
        block.style.maxWidth = "";
        block.querySelectorAll("figure.image-block.image-gallery__item").forEach(migrateLegacyGalleryItemWidth);
        return;
      }
      if (block.matches("figure.image-block")) {
        migrateLegacyImageWidthDataset(block);
      }
    }

    function resolveStoredWidthPx(block, fallbackPx, min, max) {
      ensureImageBlockPxMigrated(block);
      if (block?.dataset?.widthFit === "true") {
        return "auto";
      }
      const raw = block?.dataset?.widthPx;
      if (raw === "auto" || raw === undefined || raw === null || String(raw).trim() === "") {
        return "auto";
      }
      const n = Number(raw);
      if (!Number.isFinite(n)) return "auto";
      return clampNumber(Math.round(n), min, max, fallbackPx);
    }

    function resolveGalleryItemWidthPx(itemFigure) {
      ensureImageBlockPxMigrated(itemFigure?.closest?.(".image-gallery"));
      migrateLegacyGalleryItemWidth(itemFigure);
      if (itemFigure?.dataset?.widthFit === "true") {
        return "auto";
      }
      const raw = itemFigure?.dataset?.itemWidthPx;
      if (raw === "auto" || raw === undefined || raw === null || String(raw).trim() === "") {
        return "auto";
      }
      const n = Number(raw);
      if (!Number.isFinite(n)) return "auto";
      return clampNumber(Math.round(n), GALLERY_ITEM_WIDTH_MIN, GALLERY_ITEM_WIDTH_MAX, DEFAULT_GALLERY_ITEM_WIDTH_PX);
    }

    function createImageFigure({ src, alt, caption, width = "auto" }) {
      const figure = document.createElement("figure");
      figure.className = "image-block ee-block ee-block-image";
      figure.dataset.outlineLabel = t("blockLabels.image");
      figure.dataset.blockId = nextBlockId("image");
      figure.setAttribute("contenteditable", "false");

      const resolved = normalizeWidthPx(width, IMAGE_SINGLE_WIDTH_MIN, IMAGE_SINGLE_WIDTH_MAX, 640);
      if (resolved === "auto") {
        figure.dataset.widthPx = "auto";
        figure.style.width = "";
        figure.style.maxWidth = "";
      } else {
        figure.dataset.widthPx = String(resolved);
        figure.style.width = `${resolved}px`;
        figure.style.maxWidth = "none";
      }

      const image = document.createElement("img");
      image.src = src;
      image.alt = alt || caption || t("modal.imageAlt");
      figure.appendChild(image);

      if (caption) {
        const figcaption = document.createElement("figcaption");
        figcaption.textContent = caption;
        figcaption.setAttribute("contenteditable", "true");
        figure.appendChild(figcaption);
      }

      return figure;
    }

    function syncGalleryWidthForViewportFit(gallery) {
      if (!gallery?.matches?.(".image-gallery")) return;
      if (gallery.querySelector("[data-width-fit='true']")) {
        gallery.style.width = "100%";
        gallery.style.maxWidth = "100%";
      } else {
        gallery.style.width = "";
        gallery.style.maxWidth = "";
        gallery.dataset.widthPx = "auto";
      }
    }

    function applyGalleryItemFigureSizing(figure, itemWidth) {
      delete figure.dataset.widthFit;
      const resolved = normalizeWidthPx(itemWidth, GALLERY_ITEM_WIDTH_MIN, GALLERY_ITEM_WIDTH_MAX, DEFAULT_GALLERY_ITEM_WIDTH_PX);
      delete figure.dataset.widthPx;
      if (resolved === "auto") {
        figure.dataset.itemWidthPx = "auto";
        /* 삽입 직후 500px(markInitialImageDisplayMax) 인라인 !important 유지 */
        if (!figure.dataset.eeInitialMax) {
          figure.style.removeProperty("width");
          figure.style.removeProperty("max-width");
        }
      } else {
        clearInitialImageDisplayMax(figure);
        figure.dataset.itemWidthPx = String(resolved);
        /* 사용자 지정 Npx는 그대로 반영(에디터보다 넓으면 가로 스크롤). 예전 min(Npx,100%)는 열 너비에 가두어 1000px 입력도 안 커지는 문제 유발 */
        figure.style.removeProperty("width");
        figure.style.setProperty("width", `${resolved}px`, "important");
        figure.style.removeProperty("max-width");
        figure.style.setProperty("max-width", "none", "important");
      }
    }

    function createImageGallery(items, options = {}) {
      const gallery = document.createElement("div");
      gallery.className = "image-gallery";
      const single = items.length <= 1;
      gallery.dataset.outlineLabel = single ? t("blockLabels.image") : t("blockLabels.imageSet");
      gallery.dataset.blockId = nextBlockId(single ? "image" : "gallery");
      gallery.dataset.widthPx = "auto";
      gallery.style.width = "";
      gallery.style.maxWidth = "";

      const track = document.createElement("div");
      track.className = "image-gallery__track";
      track.setAttribute("contenteditable", "false");
      items.forEach((item, index) => {
        const figure = createImageFigure({
          src: item.src,
          alt: item.alt,
          caption: item.caption || "",
          width: "auto",
        });
        figure.classList.add("image-gallery__item");
        const perItem =
          Array.isArray(options.itemWidths) && options.itemWidths[index] != null
            ? options.itemWidths[index]
            : options.itemWidthPx ?? options.itemWidth ?? "auto";
        applyGalleryItemFigureSizing(figure, perItem);
        if (String(figure.dataset.itemWidthPx) === "auto") {
          markInitialImageDisplayMax(figure);
        }
        track.appendChild(figure);
      });
      gallery.appendChild(track);

      if (options.caption) {
        const caption = document.createElement("div");
        caption.className = "image-gallery__caption";
        caption.textContent = options.caption;
        caption.setAttribute("contenteditable", "true");
        gallery.appendChild(caption);
      }

      return gallery;
    }

    function updateImageBlockVisuals(block, options = {}) {
      if (!block) return;

      if (block.matches("figure.image-gallery__item")) {
        const gallery = block.closest(".image-gallery");
        const galleryItemCount = gallery?.querySelectorAll?.("figure.image-gallery__item")?.length ?? 0;
        const isMultiItemGallery = galleryItemCount > 1;

        if (isMultiItemGallery) {
          if (Object.hasOwn(options, "width")) {
            if (block.dataset.widthFit === "true") {
              delete block.dataset.widthFit;
              block.style.width = "";
              block.style.maxWidth = "";
              syncGalleryWidthForViewportFit(gallery);
              applyGalleryItemFigureSizing(block, resolveGalleryItemWidthPx(block));
            }
            clearInitialImageDisplayMax(block);
            applyGalleryItemFigureSizing(block, options.width);
          }
        } else if (Object.hasOwn(options, "widthFit")) {
          if (options.widthFit) {
            clearInitialImageDisplayMax(block);
            block.dataset.widthFit = "true";
            delete block.dataset.itemWidthPx;
            block.style.width = "100%";
            block.style.maxWidth = "100%";
            syncGalleryWidthForViewportFit(gallery);
          } else {
            delete block.dataset.widthFit;
            block.style.width = "";
            block.style.maxWidth = "";
            syncGalleryWidthForViewportFit(gallery);
            const raw = Object.hasOwn(options, "width") ? options.width : resolveGalleryItemWidthPx(block);
            applyGalleryItemFigureSizing(block, raw);
          }
        } else if (Object.hasOwn(options, "width")) {
          clearInitialImageDisplayMax(block);
          applyGalleryItemFigureSizing(block, options.width);
        }
        if (Object.hasOwn(options, "caption")) {
          let fig = block.querySelector("figcaption");
          if (options.caption) {
            if (!fig) {
              fig = document.createElement("figcaption");
              fig.setAttribute("contenteditable", "true");
              block.appendChild(fig);
            }
            fig.textContent = options.caption;
          } else if (fig) {
            fig.remove();
          }
        }
        return;
      }

      if (block.matches(".image-gallery")) {
        block.dataset.widthPx = "auto";
        block.style.width = "";
        block.style.maxWidth = "";

        const itemNodes = Array.from(block.querySelectorAll("figure.image-block.image-gallery__item"));
        if (Object.hasOwn(options, "itemWidths") && Array.isArray(options.itemWidths)) {
          itemNodes.forEach((itemFigure, index) => {
            const raw = options.itemWidths[index];
            applyGalleryItemFigureSizing(itemFigure, raw);
          });
        } else if (Object.hasOwn(options, "itemWidthPx")) {
          itemNodes.forEach((itemFigure) => {
            applyGalleryItemFigureSizing(itemFigure, options.itemWidthPx);
          });
        } else {
          itemNodes.forEach((itemFigure) => {
            applyGalleryItemFigureSizing(itemFigure, resolveGalleryItemWidthPx(itemFigure));
          });
        }

        let caption = block.querySelector(".image-gallery__caption");
        if (Object.hasOwn(options, "caption")) {
          if (options.caption) {
            if (!caption) {
              caption = document.createElement("div");
              caption.className = "image-gallery__caption";
              caption.setAttribute("contenteditable", "true");
              block.appendChild(caption);
            }
            caption.textContent = options.caption;
          } else if (caption) {
            caption.remove();
          }
        }
        return;
      }

      if (!block.matches("figure.image-block")) {
        return;
      }

      if (Object.hasOwn(options, "widthFit")) {
        clearInitialImageDisplayMax(block);
        if (options.widthFit) {
          block.dataset.widthFit = "true";
          delete block.dataset.widthPx;
          block.style.width = "100%";
          block.style.maxWidth = "100%";
        } else {
          delete block.dataset.widthFit;
          block.style.width = "";
          block.style.maxWidth = "";
          const rawWidth = Object.hasOwn(options, "width")
            ? options.width
            : resolveStoredWidthPx(block, 640, IMAGE_SINGLE_WIDTH_MIN, IMAGE_SINGLE_WIDTH_MAX);
          const width = normalizeWidthPx(rawWidth, IMAGE_SINGLE_WIDTH_MIN, IMAGE_SINGLE_WIDTH_MAX, 640);
          if (width === "auto") {
            block.dataset.widthPx = "auto";
            block.style.width = "";
            block.style.maxWidth = "";
          } else {
            block.dataset.widthPx = String(width);
            block.style.width = `${width}px`;
            block.style.maxWidth = "none";
          }
        }
      } else if (Object.hasOwn(options, "width")) {
        clearInitialImageDisplayMax(block);
        delete block.dataset.widthFit;
        const rawWidth = options.width;
        const width = normalizeWidthPx(rawWidth, IMAGE_SINGLE_WIDTH_MIN, IMAGE_SINGLE_WIDTH_MAX, 640);
        if (width === "auto") {
          block.dataset.widthPx = "auto";
          block.style.width = "";
          block.style.maxWidth = "";
        } else {
          block.dataset.widthPx = String(width);
          block.style.width = `${width}px`;
          block.style.maxWidth = "none";
        }
      }

      let caption = block.querySelector("figcaption");
      if (Object.hasOwn(options, "caption")) {
        if (options.caption) {
          if (!caption) {
            caption = document.createElement("figcaption");
            caption.setAttribute("contenteditable", "true");
            block.appendChild(caption);
          }
          caption.textContent = options.caption;
        } else if (caption) {
          caption.remove();
        }
      }
    }
    
    function handleImageInsert() {
      const canUploadImage = hasUploadOptions("image");
      openModal({
        title: t("modal.imageInsertTitle"),
        description: canUploadImage
          ? t("modal.imageInsertDescriptionUpload")
          : t("modal.imageInsertDescriptionUrlOnly"),
        submitLabel: t("modal.imageInsertSubmit"),
        fields: [
          ...(canUploadImage
            ? [{ name: "files", label: t("modal.imageFileLabel"), type: "file", accept: "image/*", multiple: true, hint: getUploadHint("image") }]
            : []),
          { name: "urls", label: t("modal.imageUrlLabel"), type: "textarea", rows: 4, placeholder: "https://example.com/image-1.jpg\nhttps://example.com/image-2.jpg", hint: getUploadHint("image") },
        ],
        onSubmit: async ({ files, urls }) => {
          const fileList = Array.isArray(files) ? files : files ? [files] : [];
          const urlList = String(urls || "")
            .split(/\r?\n/)
            .map((item) => item.trim())
            .filter(Boolean);
          if (!fileList.length && !urlList.length) return;

          const items = [];
          for (const file of fileList) {
            if (!validateUploadFileSize("image", file)) return;
            try {
              const uploadedAsset = await uploadFileViaAjax("image", file);
              items.push({
                src: uploadedAsset.url,
                alt: uploadedAsset?.name || file?.name || t("modal.imageAlt"),
                caption: "",
              });
            } catch (error) {
              showUploadFailure("image", error);
              return;
            }
          }

          for (const url of urlList) {
            const safeUrl = validateRequiredUrl(url, sanitizeAssetUrl, t("modal.imageUrlLabel"));
            if (!safeUrl) return;
            items.push({
              src: safeUrl,
              alt: t("modal.imageAlt"),
              caption: "",
            });
          }

          const block = createImageGallery(items);

          insertNodeAtSelection(block);
          insertNodeAtSelection(createParagraphSpacer());
          syncAll();
        },
      });
    }
    
    function toYouTubeEmbed(url) {
      const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([\w-]{11})/) || [];
      return match[1] ? `https://www.youtube.com/embed/${match[1]}` : null;
    }
    
    function toVimeoEmbed(url) {
      const match = url.match(/vimeo\.com\/(\d+)/) || [];
      return match[1] ? `https://player.vimeo.com/video/${match[1]}` : null;
    }

    const EMBED_VIDEO_WIDTH_MIN = 200;
    const EMBED_VIDEO_WIDTH_MAX = 2000;
    
    function handleVideoInsert() {
      const canUploadVideo = hasUploadOptions("video");
      openModal({
        title: t("modal.videoInsertTitle"),
        description: `${canUploadVideo
          ? t("modal.videoInsertDescriptionUpload")
          : t("modal.videoInsertDescriptionUrlOnly")}`,
        submitLabel: t("modal.videoInsertSubmit"),
        fields: [
          ...(canUploadVideo
            ? [{ name: "file", label: t("modal.videoFileLabel"), type: "file", accept: "video/*", hint: getUploadHint("video") }]
            : []),
          { name: "url", label: t("modal.videoUrlLabel"), type: "url", required: !canUploadVideo, placeholder: "https://www.youtube.com/watch?v=...", hint: getUploadHint("video") },
          {
            name: "width",
            label: t("common.maxWidthPx"),
            type: "number",
            min: EMBED_VIDEO_WIDTH_MIN,
            max: EMBED_VIDEO_WIDTH_MAX,
            hint: t("modal.videoWidthHint"),
          },
          {
            name: "caption",
            label: t("common.description"),
            type: "text",
            placeholder: t("modal.videoCaptionPlaceholder"),
            hint: t("modal.videoCaptionHint"),
          },
        ],
        onSubmit: async ({ file, url, caption, width }) => {
          if (!file && !url) return;

          const block = document.createElement("div");
          block.className = "embed-block ee-block ee-block-video";
          block.dataset.outlineLabel = t("blockLabels.video");
          block.dataset.blockId = nextBlockId("video");

          const capForTitle = String(caption ?? "").trim();

          if (file) {
            if (!validateUploadFileSize("video", file)) {
              return;
            }

            try {
              const uploadedAsset = await uploadFileViaAjax("video", file);
              const mediaWrap = document.createElement("div");
              mediaWrap.className = "embed-block__media";
              const video = document.createElement("video");
              video.src = uploadedAsset.url;
              video.controls = true;
              video.playsInline = true;
              mediaWrap.appendChild(video);
              block.appendChild(mediaWrap);
            } catch (error) {
              showUploadFailure("video", error);
              return;
            }
          } else {
            const safeUrl = validateRequiredUrl(url, sanitizeAssetUrl, t("modal.videoUrlLabel"));
            if (!safeUrl) {
              return;
            }

            const youtube = toYouTubeEmbed(safeUrl);
            const vimeo = toVimeoEmbed(safeUrl);

            if (youtube || vimeo) {
              const mediaWrap = document.createElement("div");
              mediaWrap.className = "embed-block__media";
              const iframe = document.createElement("iframe");
              iframe.src = youtube || vimeo;
              iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
              iframe.allowFullscreen = true;
              iframe.title = capForTitle || t("modal.videoTitleFallback");
              mediaWrap.appendChild(iframe);
              block.appendChild(mediaWrap);
            } else {
              const mediaWrap = document.createElement("div");
              mediaWrap.className = "embed-block__media";
              const video = document.createElement("video");
              video.src = safeUrl;
              video.controls = true;
              video.playsInline = true;
              mediaWrap.appendChild(video);
              block.appendChild(mediaWrap);
            }
          }

          const tw = String(width ?? "").trim();
          applyVideoEmbedVisuals(block, {
            caption: String(caption ?? ""),
            width: tw === "" ? "auto" : tw,
          });

          insertNodeAtSelection(block);
          insertNodeAtSelection(createParagraphSpacer());
          syncAll();
        },
      });
    }

    function ensureEmbedCaption(block) {
      if (!block?.querySelector) return null;
      let cap = block.querySelector(".embed-block__caption");
      if (!cap) {
        cap = document.createElement("div");
        cap.className = "embed-block__caption";
        cap.innerHTML = "<br>";
        block.appendChild(cap);
      }
      return cap;
    }

    function applyVideoEmbedVisuals(block, options = {}) {
      if (!block?.matches?.(".embed-block.ee-block-video")) return;
      if (Object.hasOwn(options, "caption")) {
        const cap = ensureEmbedCaption(block);
        if (cap) {
          const t = String(options.caption ?? "").trim();
          cap.textContent = t;
          if (!t) cap.innerHTML = "<br>";
        }
      }
      if (Object.hasOwn(options, "width")) {
        const raw = options.width;
        if (raw === "auto" || raw === "" || raw == null) {
          delete block.dataset.embedWidthPx;
          block.style.removeProperty("max-width");
          block.style.removeProperty("width");
          block.style.removeProperty("margin-left");
          block.style.removeProperty("margin-right");
        } else {
          const n = typeof raw === "number" ? raw : Number(String(raw).trim());
          if (Number.isFinite(n)) {
            const w = clampNumber(Math.round(n), EMBED_VIDEO_WIDTH_MIN, EMBED_VIDEO_WIDTH_MAX, 800);
            block.dataset.embedWidthPx = String(w);
            block.style.setProperty("max-width", `${w}px`, "important");
            block.style.setProperty("width", "100%", "important");
            block.style.setProperty("margin-left", "auto", "important");
            block.style.setProperty("margin-right", "auto", "important");
          }
        }
      }
    }

    function openVideoEditModal(block = activeVideoBlock || getNearestVideoEmbed(getCurrentReferenceElement())) {
      if (!block?.matches?.(".embed-block.ee-block-video")) return;
      ensureEmbedCaption(block);
      const capEl = block.querySelector(".embed-block__caption");
      const captionFieldValue = (capEl?.textContent || "").replace(/\u200b/g, "").trim();
      const wRaw = block.dataset.embedWidthPx;
      const widthFieldValue =
        wRaw && String(wRaw).trim() !== "" && wRaw !== "auto" ? String(wRaw) : "";

      openModal({
        title: t("modal.videoSettingsTitle"),
        description: t("modal.videoSettingsDescription"),
        submitLabel: t("common.apply"),
        fields: [
          {
            name: "width",
            label: t("common.maxWidthPx"),
            type: "number",
            min: EMBED_VIDEO_WIDTH_MIN,
            max: EMBED_VIDEO_WIDTH_MAX,
            value: widthFieldValue,
            hint: t("modal.videoWidthHint"),
          },
          {
            name: "caption",
            label: t("common.description"),
            type: "text",
            value: captionFieldValue,
            placeholder: t("modal.videoCaptionPlaceholder"),
          },
        ],
        onSubmit: async (values) => {
          const tw = String(values.width ?? "").trim();
          const cap = String(values.caption ?? "");
          applyVideoEmbedVisuals(block, {
            width: tw === "" ? "auto" : tw,
            caption: cap,
          });
          syncAll();
        },
      });
    }
    
    function handleQuoteInsert() {
      insertHtmlAtSelection(`
        <blockquote class="quote-block" data-outline-label="${escapeHtml(t("blockLabels.quote"))}" data-block-id="${nextBlockId("quote")}">
          <p>${escapeHtml(t("modal.quoteDefaultText"))}</p>
          <cite>${escapeHtml(t("modal.quoteDefaultSource"))}</cite>
        </blockquote>
        <p><br></p>
      `);
      syncAll();
    }
    
    function handleDividerInsert() {
      insertHtmlAtSelection(`
        <hr data-outline-label="${escapeHtml(t("blockLabels.divider"))}" data-block-id="${nextBlockId("divider")}">
        <p><br></p>
      `);
      syncAll();
    }
    
    

    

    function openTableCellStyleModal(cell = activeTableCell || getNearestTableCell()) {
      if (!cell) return;
      openModal({
        title: t("modal.cellStyleTitle"),
        description: t("modal.cellStyleDescription"),
        submitLabel: t("common.apply"),
        fields: [
          { name: "fontSize", label: t("common.fontSizePx"), type: "number", min: 12, max: 40, value: parseInteger(cell.style.fontSize, 16) || "16" },
          { name: "textColor", label: t("common.textColor"), type: "color", value: normalizeColorOrEmpty(cell.style.color) || "#232629" },
          { name: "backgroundColor", label: t("common.backgroundColor"), type: "color", value: normalizeColorOrEmpty(cell.style.backgroundColor) || "#ffffff" },
        ],
        onSubmit: async (values) => {
          cell.style.fontSize = `${clampNumber(values.fontSize, 12, 40, 16)}px`;
          cell.style.color = normalizeColorOrEmpty(values.textColor) || "#232629";
          cell.style.backgroundColor = normalizeColorOrEmpty(values.backgroundColor) || "#ffffff";
          syncAll();
        },
      });
    }

    

    

    function mergeTableCellWithRight(cell = activeTableCell || getNearestTableCell()) {
      if (!cell) return;
      const nextCell = cell.nextElementSibling;
      if (!nextCell) return;
      const cellRowSpan = parseInteger(cell.getAttribute("rowspan"), 1);
      const nextRowSpan = parseInteger(nextCell.getAttribute("rowspan"), 1);
      if (cellRowSpan !== nextRowSpan) {
        window.alert(t("alerts.mergeRightMismatch"));
        return;
      }
      const mergedText = [cell.textContent, nextCell.textContent].filter(Boolean).join("\n");
      cell.textContent = mergedText;
      cell.colSpan = Math.max(1, parseInteger(cell.getAttribute("colspan"), 1)) + Math.max(1, parseInteger(nextCell.getAttribute("colspan"), 1));
      nextCell.remove();
      ensureTableColGroup(cell.closest("table"));
      syncAll();
    }

    function mergeTableCellDown(cell = activeTableCell || getNearestTableCell()) {
      if (!cell?.parentElement?.nextElementSibling) return;
      const currentRow = cell.parentElement;
      const nextRow = currentRow.nextElementSibling;
      const columnIndex = getCellColumnIndex(cell);
      const belowCell = getCellAtColumn(nextRow, columnIndex);
      if (!belowCell) return;
      const cellColSpan = parseInteger(cell.getAttribute("colspan"), 1);
      const belowColSpan = parseInteger(belowCell.getAttribute("colspan"), 1);
      if (cellColSpan !== belowColSpan) {
        window.alert(t("alerts.mergeDownMismatch"));
        return;
      }
      const mergedText = [cell.textContent, belowCell.textContent].filter(Boolean).join("\n");
      cell.textContent = mergedText;
      cell.rowSpan = Math.max(1, parseInteger(cell.getAttribute("rowspan"), 1)) + Math.max(1, parseInteger(belowCell.getAttribute("rowspan"), 1));
      belowCell.remove();
      syncAll();
    }

    

    function openImageEditModal(block = activeImageBlock || getNearestImageBlock()) {
      if (!block) return;
      if (block.matches(".image-gallery")) {
        return;
      }
      ensureImageBlockPxMigrated(block);

      const isGalleryItem = block.matches("figure.image-gallery__item");
      const galleryItemCount = isGalleryItem
        ? block.closest(".image-gallery")?.querySelectorAll("figure.image-gallery__item").length ?? 0
        : 0;
      const isMultiItemGallery = isGalleryItem && galleryItemCount > 1;
      const widthFitChecked = block.dataset.widthFit === "true";

      const widthFieldValue = (() => {
        if (!isMultiItemGallery && widthFitChecked) return "";
        if (isGalleryItem) {
          const w = resolveGalleryItemWidthPx(block);
          return w === "auto" ? "" : String(w);
        }
        if (!block.matches("figure.image-block")) return "";
        const w = resolveStoredWidthPx(block, 640, IMAGE_SINGLE_WIDTH_MIN, IMAGE_SINGLE_WIDTH_MAX);
        return w === "auto" ? "" : String(w);
      })();

      const captionFieldValue = block.querySelector("figcaption")?.textContent || "";

      const widthFieldBase = {
        name: "width",
        label: t("common.widthPx"),
        type: "number",
        value: widthFieldValue,
        min: isGalleryItem ? GALLERY_ITEM_WIDTH_MIN : IMAGE_SINGLE_WIDTH_MIN,
        max: isGalleryItem ? GALLERY_ITEM_WIDTH_MAX : IMAGE_SINGLE_WIDTH_MAX,
      };

      const fields = isMultiItemGallery
        ? [
            {
              ...widthFieldBase,
              hint: t("modal.imageWidthHint"),
            },
            { name: "caption", label: t("common.caption"), type: "text", value: captionFieldValue, placeholder: t("modal.imageCaptionPlaceholder") },
          ]
        : [
            {
              type: "imageWidthFit",
              label: t("common.widthPx"),
              widthName: "width",
              fitName: "fitViewport",
              fitLabel: t("common.fitViewport"),
              value: widthFieldValue,
              fitValue: widthFitChecked,
              widthDisabled: widthFitChecked,
              min: isGalleryItem ? GALLERY_ITEM_WIDTH_MIN : IMAGE_SINGLE_WIDTH_MIN,
              max: isGalleryItem ? GALLERY_ITEM_WIDTH_MAX : IMAGE_SINGLE_WIDTH_MAX,
              hint: t("modal.imageFitHint"),
            },
            { name: "caption", label: t("common.caption"), type: "text", value: captionFieldValue, placeholder: t("modal.imageCaptionPlaceholder") },
          ];

      openModal({
        title: t("modal.imageSettingsTitle"),
        description: isGalleryItem
          ? t("modal.imageSettingsDescriptionSingle")
          : t("modal.imageSettingsDescriptionGeneric"),
        submitLabel: t("common.apply"),
        fields,
        onSubmit: async (values) => {
          const tw = String(values.width ?? "").trim();
          const capNew = String(values.caption ?? "").trim();
          const capOld = String(captionFieldValue ?? "").trim();
          const fitNew = Boolean(values.fitViewport);
          const widthSame = tw === String(widthFieldValue ?? "").trim();
          const captionSame = capNew === capOld;
          const fitSame = isMultiItemGallery ? true : fitNew === widthFitChecked;
          const dimensionsUnchanged = widthSame && fitSame;

          if (dimensionsUnchanged && captionSame) {
            syncAll();
            return;
          }
          if (dimensionsUnchanged && !captionSame) {
            updateImageBlockVisuals(block, { caption: values.caption });
            syncAll();
            return;
          }

          if (isMultiItemGallery) {
            const gal = block.closest(".image-gallery");
            if (block.dataset.widthFit === "true") {
              delete block.dataset.widthFit;
              block.style.width = "";
              block.style.maxWidth = "";
              syncGalleryWidthForViewportFit(gal);
            }
            updateImageBlockVisuals(block, {
              width: tw === "" ? "auto" : tw,
              caption: values.caption,
            });
          } else {
            const fit = Boolean(values.fitViewport);
            updateImageBlockVisuals(block, {
              widthFit: fit,
              width: fit ? "auto" : (tw === "" ? "auto" : tw),
              caption: values.caption,
            });
          }
          syncAll();
        },
      });
    }

    

    

    

    

    

    

    

    

    function isSelectionInsideTable() {
      return Boolean(getNearestTableBlock(getCurrentReferenceElement()));
    }

    

    

    

    

    

    

    

    

    

    

    

    

    

    

    

    

    

    function removeTableRow(cell = activeTableCell || getNearestTableCell()) {
      const row = cell?.parentElement;
      const section = row?.parentElement;
      if (!row || !section) return;
      if (section.querySelectorAll("tr").length <= 1) {
        window.alert(t("alerts.lastRow"));
        return;
      }
      row.remove();
      setActiveTableCell(null);
      syncAll();
    }

    

    function deleteTableBlock(block = getNearestTableBlock(activeTableCell || getCurrentReferenceElement())) {
      if (!block) return;
      const nextFocusTarget = block.nextElementSibling;
      block.remove();
      if (nextFocusTarget) {
        placeCaretAfterNode(nextFocusTarget);
      } else {
        ensureTrailingEditableParagraph();
        placeCaretAtEnd();
      }
      setActiveTableCell(null);
      syncAll();
    }

    

    function toggleTableMenu(forceHidden = null) {
      const controls = getTableToolbarControls();
      if (!controls.menu) return;
      controls.menu.hidden = typeof forceHidden === "boolean" ? forceHidden : !controls.menu.hidden;
    }

    

    

    

    

    

    

    

    

    function getSelectedTableCells() {
      if (selectedTableCells.length) {
        return selectedTableCells;
      }
      return activeTableCell ? [activeTableCell] : [];
    }

    function applyTableVerticalAlign(value) {
      getSelectedTableCells().forEach((cell) => {
        cell.style.verticalAlign = value;
      });
      syncAll();
    }

    

    

    

    

    function openTableStyleModal(block = getNearestTableBlock()) {
      if (!block) return;
      openModal({
        title: t("modal.tableSettingsTitle"),
        description: t("modal.tableSettingsDescription"),
        submitLabel: t("common.apply"),
        fields: [
          { name: "overflowMode", label: t("modal.tableOverflowMode"), type: "select", value: block.dataset.overflowMode || "scroll", options: [
            { value: "scroll", label: t("modal.tableOverflowScroll") },
            { value: "fit", label: t("modal.tableOverflowFit") },
          ] },
        ],
        onSubmit: async (values) => {
          applyTableBlockVisuals(block, {
            overflowMode: values.overflowMode || "scroll",
          });
          syncAll();
        },
      });
    }

    

    

    function measureRenderedTableColumnWidths(table) {
      const colgroup = ensureTableColGroup(table);
      if (!colgroup) return [];

      const widths = Array.from(colgroup.children, () => 0);
      const rows = Array.from(table.querySelectorAll("tr"));

      rows.forEach((row) => {
        if (widths.every((width) => width > 0)) return;

        let columnIndex = 0;
        Array.from(row.children).forEach((cell) => {
          const colSpan = Math.max(1, parseInteger(cell.getAttribute("colspan"), 1));
          const rectWidth = cell.getBoundingClientRect().width;
          const unitWidth = rectWidth > 0 ? rectWidth / colSpan : 0;

          for (let offset = 0; offset < colSpan; offset += 1) {
            const targetIndex = columnIndex + offset;
            if (widths[targetIndex] === 0 && unitWidth > 0) {
              widths[targetIndex] = unitWidth;
            }
          }

          columnIndex += colSpan;
        });
      });

      return widths.map((width, index) => {
        if (width > 0) {
          return Math.max(30, Math.round(width));
        }
        const col = colgroup.children[index];
        const fallback = col?.getBoundingClientRect?.().width || parseInteger(col?.style?.width, 160) || 160;
        return Math.max(30, Math.round(fallback));
      });
    }

    function getCurrentTableColumnWidths(table) {
      const colgroup = ensureTableColGroup(table);
      if (!colgroup) return [];
      return Array.from(colgroup.children).map((col) => {
        const styleWidth = parseInteger(col.style.width, 0);
        const rectWidth = col.getBoundingClientRect?.().width || 0;
        return Math.max(30, Math.round(styleWidth || rectWidth || 160));
      });
    }

    function freezeRenderedTableColumnWidths(table) {
      const colgroup = ensureTableColGroup(table);
      if (!colgroup) return [];
      const widths = measureRenderedTableColumnWidths(table);
      widths.forEach((width, index) => {
        const col = colgroup.children[index];
        if (col) {
          col.style.width = `${Math.max(30, width)}px`;
        }
      });
      return widths;
    }

    function syncScrollableTableWidth(table) {
      if (!table) return;
      const widths = getCurrentTableColumnWidths(table);
      const totalWidth = widths.reduce((sum, width) => sum + width, 0);
      const resolvedWidth = Math.max(30, Math.round(totalWidth || table.getBoundingClientRect().width || 0));
      table.style.width = `${resolvedWidth}px`;
      table.style.minWidth = `${resolvedWidth}px`;
      table.style.tableLayout = "fixed";
      syncScrollableTableViewport(table);
    }

    function getTableAvailableViewportWidth() {
      const shellWidth = editor?.closest?.(".editor-shell")?.getBoundingClientRect?.().width || 0;
      const editorWidth = editor?.getBoundingClientRect?.().width || editor?.clientWidth || shellWidth || 0;
      if (!editorWidth) return 0;

      const styles = window.getComputedStyle(editor);
      const paddingLeft = parseFloat(styles.paddingLeft || "0") || 0;
      const paddingRight = parseFloat(styles.paddingRight || "0") || 0;
      return Math.max(0, Math.round(editorWidth - paddingLeft - paddingRight));
    }

    function syncScrollableTableViewport(table) {
      const block = table?.closest?.(".table-wrap");
      const viewport = block?.querySelector?.(".table-wrap__viewport");
      if (!block || !viewport) return;

      if (block.dataset.overflowMode === "fit") {
        block.style.width = "100%";
        viewport.style.width = "100%";
        return;
      }

      const availableWidth = getTableAvailableViewportWidth();
      const tableWidth = Math.max(
        parseInteger(table.style.width, 0) || 0,
        Math.round(table.getBoundingClientRect?.().width || 0),
        Math.round(table.scrollWidth || 0),
      );
      const shouldConstrainToEditor = availableWidth > 0 && tableWidth > availableWidth;
      block.style.width = shouldConstrainToEditor ? "100%" : "auto";
      viewport.style.width = shouldConstrainToEditor ? "100%" : "auto";
    }

    function syncFitTableColumnWidths(table) {
      const colgroup = ensureTableColGroup(table);
      if (!colgroup) return;

      const widths = getCurrentTableColumnWidths(table);
      const totalWidth = widths.reduce((sum, width) => sum + width, 0);
      if (!totalWidth) {
        Array.from(colgroup.children).forEach((col) => {
          col.style.width = "";
        });
        return;
      }

      widths.forEach((width, index) => {
        const col = colgroup.children[index];
        if (!col) return;
        const ratio = width / totalWidth;
        col.style.width = `${Math.max(0, ratio * 100)}%`;
      });
    }

    function createTableCell(tagName, text, config = {}) {
      const cell = document.createElement(tagName);
      cell.textContent = text;
      cell.style.minWidth = "30px";
      cell.style.verticalAlign = "top";
      if (config.rowHeight) {
        cell.style.height = `${config.rowHeight}px`;
      }
      return cell;
    }

    

    

    function removeTableColumn(cell = activeTableCell || getNearestTableCell()) {
      const table = cell?.closest?.("table");
      if (!table) return;
      const colgroup = ensureTableColGroup(table);
      const columnIndex = getCellColumnIndex(cell);
      if (colgroup.children.length <= 1) {
        window.alert(t("alerts.lastCol"));
        return;
      }

      colgroup.children[columnIndex]?.remove();
      Array.from(table.querySelectorAll("tr")).forEach((row) => {
        const targetCell = getCellAtColumn(row, columnIndex);
        targetCell?.remove();
      });

      if (table.closest(".table-wrap")?.dataset.overflowMode !== "fit") {
        syncScrollableTableWidth(table);
      }
      setActiveTableCell(null);
      syncAll();
    }

    function applyTableBlockVisuals(block, options) {
      if (!block) return;
      block.dataset.overflowMode = options.overflowMode || "scroll";
      block.dataset.cornerStyle = "square";
      block.style.setProperty("--table-cell-min-width", "30px");
      block.style.maxWidth = "100%";

      const table = block.querySelector("table");
      const viewport = block.querySelector(".table-wrap__viewport");
      ensureTableColGroup(table);
      if (!table) return;

      if (block.dataset.overflowMode === "fit") {
        block.style.width = "100%";
        if (viewport) {
          viewport.style.width = "100%";
          viewport.scrollLeft = 0;
        }
        syncFitTableColumnWidths(table);
        table.style.width = "";
        table.style.minWidth = "";
        table.style.tableLayout = "";
      } else {
        if (viewport) {
          viewport.style.width = "auto";
        }
        block.style.width = "auto";
        freezeRenderedTableColumnWidths(table);
        syncScrollableTableWidth(table);
      }
    }

    function toggleTableOverflow(block = getNearestTableBlock(activeTableCell || getCurrentReferenceElement())) {
      if (!block) return;
      applyTableBlockVisuals(block, {
        overflowMode: block.dataset.overflowMode === "fit" ? "scroll" : "fit",
      });
      syncAll();
    }

    function startTableResize(event) {
      const bodyStyle = window.document?.body?.style || document.body?.style || null;
      const resizeTarget = getResizableCellFromPointerEvent(event);
      if (!resizeTarget) return false;
      const { cell, axis } = resizeTarget;

      if (axis === "col") {
        const table = cell.closest("table");
        if (!table) return false;

        const widths = freezeRenderedTableColumnWidths(table);
        const colgroup = ensureTableColGroup(table);
        const columnIndex = getCellColumnIndex(cell);
        const col = colgroup?.children[columnIndex];
        if (!col) return false;

        tableResizeState = {
          pointerId: event.pointerId,
          axis,
          table,
          tableBlock: table.closest(".table-wrap"),
          col,
          startX: event.clientX,
          startWidth: widths[columnIndex] || cell.getBoundingClientRect().width || parseInteger(col.style.width, 160) || 160,
          switchedToScroll: false,
        };
      } else {
        const row = cell.parentElement;
        if (!row) return false;
        tableResizeState = {
          pointerId: event.pointerId,
          axis,
          row,
          startY: event.clientY,
          startHeight: row.getBoundingClientRect().height || parseInteger(row.style.height, 44) || 44,
        };
      }

      editor.setPointerCapture?.(event.pointerId);
      cell.classList.add(axis === "row" ? "is-resize-row-hover" : "is-resize-col-hover");
      editor.style.cursor = axis === "row" ? "row-resize" : "col-resize";
      if (bodyStyle) bodyStyle.cursor = axis === "row" ? "row-resize" : "col-resize";
      event.preventDefault();
      return true;
    }

    function continueTableResize(event) {
      if (!tableResizeState || tableResizeState.pointerId !== event.pointerId) return;

      if (tableResizeState.axis === "col") {
        const nextWidth = clampNumber(
          tableResizeState.startWidth + (event.clientX - tableResizeState.startX),
          30,
          640,
          tableResizeState.startWidth,
        );

        tableResizeState.col.style.width = `${nextWidth}px`;

        if (!tableResizeState.switchedToScroll && tableResizeState.tableBlock?.dataset.overflowMode === "fit") {
          tableResizeState.tableBlock.dataset.overflowMode = "scroll";
          tableResizeState.switchedToScroll = true;
        }

        syncScrollableTableWidth(tableResizeState.table);
      }

      if (tableResizeState.axis === "row") {
        const nextHeight = clampNumber(
          tableResizeState.startHeight + (event.clientY - tableResizeState.startY),
          24,
          480,
          tableResizeState.startHeight,
        );
        tableResizeState.row.style.height = `${nextHeight}px`;
      }

      syncContextToolbars();
      notifyEasyEditorHostHeight();
    }

    function stopTableResize(event) {
      const bodyStyle = window.document?.body?.style || document.body?.style || null;
      if (!tableResizeState || (event?.pointerId != null && tableResizeState.pointerId !== event.pointerId)) return;
      if (event?.pointerId != null && editor.hasPointerCapture?.(event.pointerId)) {
        editor.releasePointerCapture(event.pointerId);
      }
      tableResizeState = null;
      editor.querySelectorAll(".is-resize-col-hover, .is-resize-row-hover").forEach((cell) => {
        cell.classList.remove("is-resize-col-hover", "is-resize-row-hover");
      });
      editor.style.cursor = "";
      if (bodyStyle) bodyStyle.cursor = "";
      syncContextToolbars();
      syncPreview();
      notifyEasyEditorHostHeight();
    }

    function openTableCellBackgroundModal(cells = getSelectedTableCells()) {
      const targetCells = (cells || []).filter(Boolean);
      if (!targetCells.length) return;

      const sampleCell = targetCells[0];
      const sampleColor = normalizeColorOrEmpty(sampleCell.style.backgroundColor) || "#ffffff";

      openModal({
        title: t("modal.cellBackgroundTitle"),
        description: t("modal.cellBackgroundDescription"),
        submitLabel: t("common.apply"),
        fields: [
          { name: "backgroundColor", label: t("common.backgroundColor"), type: "color", value: sampleColor },
          { name: "clear", label: t("modal.cellBackgroundClear"), type: "checkbox", value: false },
        ],
        onSubmit: async ({ backgroundColor, clear }) => {
          targetCells.forEach((cell) => {
            if (clear) {
              cell.style.removeProperty("background-color");
              return;
            }

            cell.style.backgroundColor = normalizeColorOrEmpty(backgroundColor) || "#ffffff";
          });

          syncAll();
        },
      });
    }

    function handleTableInsert() {
      openModal({
        title: t("modal.tableInsertTitle"),
        description: t("modal.tableInsertDescription"),
        submitLabel: t("modal.tableInsertSubmit"),
        fields: [
          { name: "rows", label: t("common.row"), type: "number", min: 2, max: 12, value: "3" },
          { name: "cols", label: t("common.col"), type: "number", min: 2, max: 8, value: "3" },
        ],
        onSubmit: async ({ rows, cols }) => {
          const rowCount = Math.max(2, Math.min(12, Number(rows) || 3));
          const colCount = Math.max(2, Math.min(8, Number(cols) || 3));
          const cellMinWidth = 160;
          const overflowMode = "fit";
          const block = createTableBlockElement({
            rowCount,
            colCount,
            overflowMode,
            cellMinWidth,
          });

          insertTableBlockAtCurrentContext(block);
          applyTableBlockVisuals(block, {
            overflowMode,
          });
          syncAll();
        },
      });
    }

    

    

    function getTableTargetCells() {
      const selectedCells = getSelectedTableCells().filter(Boolean);
      if (selectedCells.length) {
        return selectedCells;
      }
      return activeTableCell ? [activeTableCell] : [];
    }

    

    

    

    

    

    function applyTableCellBackground(colorValue, cells = getTableTargetCells()) {
      const normalizedColor = normalizeColorOrEmpty(colorValue);
      if (!normalizedColor) return;

      Array.from(new Set((cells || []).filter(Boolean))).forEach((cell) => {
        cell.style.backgroundColor = normalizedColor;
      });

      syncTableStyleControls();
      syncPreview();
    }

    function clearTableCellBackground(cells = getTableTargetCells()) {
      Array.from(new Set((cells || []).filter(Boolean))).forEach((cell) => {
        cell.style.removeProperty("background-color");
      });

      syncTableStyleControls();
      syncPreview();
    }

    function showTableContextMenu(clientX, clientY, anchorRect = null) {
      if (!tableContextToolbar) return;
      const hasTargets = getTableTargetCells().length > 0 || Boolean(activeTableCell);
      if (!hasTargets) return;

      tableContextToolbar.hidden = false;
      tableContextToolbar.dataset.manualOpen = "true";
      tableContextToolbar.style.visibility = "hidden";
      tableContextToolbar.style.left = "0px";
      tableContextToolbar.style.top = "0px";

      const rect = tableContextToolbar.getBoundingClientRect();
      const width = rect.width || tableContextToolbar.offsetWidth || 220;
      const height = rect.height || tableContextToolbar.offsetHeight || 260;
      const offset = 10;
      const padding = 12;
      const positionContainer = document.querySelector(".editor-shell") || tableContextToolbar.parentElement;
      const containerRect = positionContainer?.getBoundingClientRect?.() || {
        left: 0,
        top: 0,
        right: window.innerWidth,
        bottom: window.innerHeight,
        width: window.innerWidth,
        height: window.innerHeight,
      };
      const maxLeft = Math.max(padding, containerRect.width - width - padding);
      const maxTop = Math.max(padding, containerRect.height - height - padding);

      let anchorX = clientX;
      let anchorY = clientY;
      if (anchorRect) {
        const isWithinAnchor = Number.isFinite(anchorX)
          && Number.isFinite(anchorY)
          && anchorX >= anchorRect.left - 2
          && anchorX <= anchorRect.right + 2
          && anchorY >= anchorRect.top - 2
          && anchorY <= anchorRect.bottom + 2;
        if (!isWithinAnchor) {
          anchorX = anchorRect.right - 8;
          anchorY = anchorRect.top + Math.min(Math.max(anchorRect.height / 2, 14), Math.max(anchorRect.height - 8, 14));
        }
      }
      if (!Number.isFinite(anchorX) || !Number.isFinite(anchorY)) {
        anchorX = anchorRect ? (anchorRect.left + anchorRect.right) / 2 : (containerRect.left + containerRect.right) / 2;
        anchorY = anchorRect ? (anchorRect.top + anchorRect.bottom) / 2 : (containerRect.top + containerRect.bottom) / 2;
      }

      const normalizedSpaceRight = containerRect.right - anchorX - padding;
      const normalizedSpaceLeft = anchorX - containerRect.left - padding;
      const normalizedSpaceBelow = containerRect.bottom - anchorY - padding;
      const normalizedSpaceAbove = anchorY - containerRect.top - padding;

      let left = anchorX + offset;
      if (normalizedSpaceRight < width + offset && normalizedSpaceLeft >= width + offset) {
        left = anchorX - width - offset;
      }
      left = Math.min(maxLeft, Math.max(padding, left - containerRect.left));

      let top = anchorY + offset;
      if (normalizedSpaceBelow < height + offset && normalizedSpaceAbove >= height + offset) {
        top = anchorY - height - offset;
      }
      top = Math.min(maxTop, Math.max(padding, top - containerRect.top));

      tableContextToolbar.style.left = `${left}px`;
      tableContextToolbar.style.top = `${top}px`;
      tableContextToolbar.style.visibility = "";

      updateTableActionState();
      syncTableStyleControls();
    }

    function hideTableContextMenu() {
      if (!tableContextToolbar) return;
      delete tableContextToolbar.dataset.manualOpen;
      hideContextToolbar(tableContextToolbar);
    }

    function showImageContextMenu(clientX, clientY, anchorRect = null) {
      if (!imageContextToolbar) return;

      hideFileContextMenu();
      hideVideoContextMenu();

      imageContextToolbar.hidden = false;
      imageContextToolbar.dataset.manualOpen = "true";
      imageContextToolbar.style.visibility = "hidden";
      imageContextToolbar.style.left = "0px";
      imageContextToolbar.style.top = "0px";

      const rect = imageContextToolbar.getBoundingClientRect();
      const width = rect.width || imageContextToolbar.offsetWidth || 220;
      const height = rect.height || imageContextToolbar.offsetHeight || 40;
      const offset = 10;
      const padding = 12;
      const positionContainer = document.querySelector(".editor-shell") || imageContextToolbar.parentElement;
      const containerRect = positionContainer?.getBoundingClientRect?.() || {
        left: 0,
        top: 0,
        right: window.innerWidth,
        bottom: window.innerHeight,
        width: window.innerWidth,
        height: window.innerHeight,
      };
      const maxLeft = Math.max(padding, containerRect.width - width - padding);
      const maxTop = Math.max(padding, containerRect.height - height - padding);

      let anchorX = clientX;
      let anchorY = clientY;
      if (anchorRect) {
        const isWithinAnchor = Number.isFinite(anchorX)
          && Number.isFinite(anchorY)
          && anchorX >= anchorRect.left - 2
          && anchorX <= anchorRect.right + 2
          && anchorY >= anchorRect.top - 2
          && anchorY <= anchorRect.bottom + 2;
        if (!isWithinAnchor) {
          anchorX = anchorRect.right - 8;
          anchorY = anchorRect.top + Math.min(Math.max(anchorRect.height / 2, 14), Math.max(anchorRect.height - 8, 14));
        }
      }
      if (!Number.isFinite(anchorX) || !Number.isFinite(anchorY)) {
        anchorX = anchorRect ? (anchorRect.left + anchorRect.right) / 2 : (containerRect.left + containerRect.right) / 2;
        anchorY = anchorRect ? (anchorRect.top + anchorRect.bottom) / 2 : (containerRect.top + containerRect.bottom) / 2;
      }

      const normalizedSpaceRight = containerRect.right - anchorX - padding;
      const normalizedSpaceLeft = anchorX - containerRect.left - padding;
      const normalizedSpaceBelow = containerRect.bottom - anchorY - padding;
      const normalizedSpaceAbove = anchorY - containerRect.top - padding;

      let left = anchorX + offset;
      if (normalizedSpaceRight < width + offset && normalizedSpaceLeft >= width + offset) {
        left = anchorX - width - offset;
      }
      left = Math.min(maxLeft, Math.max(padding, left - containerRect.left));

      const clickLowerHalfImage =
        Boolean(anchorRect) && clientY >= anchorRect.top + anchorRect.height * 0.5;
      let top;
      if (clickLowerHalfImage) {
        top = anchorY - height - offset;
        if (normalizedSpaceAbove < height + offset && normalizedSpaceBelow >= height + offset) {
          top = anchorY + offset;
        }
      } else {
        top = anchorY + offset;
        if (normalizedSpaceBelow < height + offset && normalizedSpaceAbove >= height + offset) {
          top = anchorY - height - offset;
        }
      }
      top = Math.min(maxTop, Math.max(padding, top - containerRect.top));

      imageContextToolbar.style.left = `${left}px`;
      imageContextToolbar.style.top = `${top}px`;
      imageContextToolbar.style.visibility = "";

      updateImageActionState();
    }

    function hideImageContextMenu() {
      if (!imageContextToolbar) return;
      delete imageContextToolbar.dataset.manualOpen;
      hideContextToolbar(imageContextToolbar);
      setActiveImageBlock(null);
    }

    function showVideoContextMenu(clientX, clientY, anchorRect = null) {
      if (!videoContextToolbar) return;

      hideFileContextMenu();
      hideImageContextMenu();

      videoContextToolbar.hidden = false;
      videoContextToolbar.dataset.manualOpen = "true";
      videoContextToolbar.style.visibility = "hidden";
      videoContextToolbar.style.left = "0px";
      videoContextToolbar.style.top = "0px";

      const rect = videoContextToolbar.getBoundingClientRect();
      const width = rect.width || videoContextToolbar.offsetWidth || 220;
      const height = rect.height || videoContextToolbar.offsetHeight || 40;
      const offset = 10;
      const padding = 12;
      const positionContainer = document.querySelector(".editor-shell") || videoContextToolbar.parentElement;
      const containerRect = positionContainer?.getBoundingClientRect?.() || {
        left: 0,
        top: 0,
        right: window.innerWidth,
        bottom: window.innerHeight,
        width: window.innerWidth,
        height: window.innerHeight,
      };
      const maxLeft = Math.max(padding, containerRect.width - width - padding);
      const maxTop = Math.max(padding, containerRect.height - height - padding);

      let anchorX = clientX;
      let anchorY = clientY;
      if (anchorRect) {
        const isWithinAnchor =
          Number.isFinite(anchorX) &&
          Number.isFinite(anchorY) &&
          anchorX >= anchorRect.left - 2 &&
          anchorX <= anchorRect.right + 2 &&
          anchorY >= anchorRect.top - 2 &&
          anchorY <= anchorRect.bottom + 2;
        if (!isWithinAnchor) {
          anchorX = anchorRect.right - 8;
          anchorY = anchorRect.top + Math.min(Math.max(anchorRect.height / 2, 14), Math.max(anchorRect.height - 8, 14));
        }
      }
      if (!Number.isFinite(anchorX) || !Number.isFinite(anchorY)) {
        anchorX = anchorRect ? (anchorRect.left + anchorRect.right) / 2 : (containerRect.left + containerRect.right) / 2;
        anchorY = anchorRect ? (anchorRect.top + anchorRect.bottom) / 2 : (containerRect.top + containerRect.bottom) / 2;
      }

      const normalizedSpaceRight = containerRect.right - anchorX - padding;
      const normalizedSpaceLeft = anchorX - containerRect.left - padding;
      const normalizedSpaceBelow = containerRect.bottom - anchorY - padding;
      const normalizedSpaceAbove = anchorY - containerRect.top - padding;

      let left = anchorX + offset;
      if (normalizedSpaceRight < width + offset && normalizedSpaceLeft >= width + offset) {
        left = anchorX - width - offset;
      }
      left = Math.min(maxLeft, Math.max(padding, left - containerRect.left));

      const clickLowerHalf =
        Boolean(anchorRect) && clientY >= anchorRect.top + anchorRect.height * 0.5;
      let top;
      if (clickLowerHalf) {
        top = anchorY - height - offset;
        if (normalizedSpaceAbove < height + offset && normalizedSpaceBelow >= height + offset) {
          top = anchorY + offset;
        }
      } else {
        top = anchorY + offset;
        if (normalizedSpaceBelow < height + offset && normalizedSpaceAbove >= height + offset) {
          top = anchorY - height - offset;
        }
      }
      top = Math.min(maxTop, Math.max(padding, top - containerRect.top));

      videoContextToolbar.style.left = `${left}px`;
      videoContextToolbar.style.top = `${top}px`;
      videoContextToolbar.style.visibility = "";

      updateVideoActionState();
    }

    function hideVideoContextMenu() {
      if (!videoContextToolbar) return;
      delete videoContextToolbar.dataset.manualOpen;
      hideContextToolbar(videoContextToolbar);
      setActiveVideoBlock(null);
    }

    function hideFileContextMenu() {
      if (!fileContextToolbar) return;
      delete fileContextToolbar.dataset.manualOpen;
      hideContextToolbar(fileContextToolbar);
      setActiveFileBlock(null);
    }

    function showFileContextMenu(clientX, clientY, anchorRect = null) {
      if (!fileContextToolbar) return;

      hideImageContextMenu();
      hideVideoContextMenu();

      fileContextToolbar.hidden = false;
      fileContextToolbar.dataset.manualOpen = "true";
      fileContextToolbar.style.visibility = "hidden";
      fileContextToolbar.style.left = "0px";
      fileContextToolbar.style.top = "0px";

      const rect = fileContextToolbar.getBoundingClientRect();
      const width = rect.width || fileContextToolbar.offsetWidth || 220;
      const height = rect.height || fileContextToolbar.offsetHeight || 40;
      const offset = 10;
      const padding = 12;
      const positionContainer = document.querySelector(".editor-shell") || fileContextToolbar.parentElement;
      const containerRect = positionContainer?.getBoundingClientRect?.() || {
        left: 0,
        top: 0,
        right: window.innerWidth,
        bottom: window.innerHeight,
        width: window.innerWidth,
        height: window.innerHeight,
      };
      const maxLeft = Math.max(padding, containerRect.width - width - padding);
      const maxTop = Math.max(padding, containerRect.height - height - padding);

      let anchorX = clientX;
      let anchorY = clientY;
      if (anchorRect) {
        const isWithinAnchor =
          Number.isFinite(anchorX) &&
          Number.isFinite(anchorY) &&
          anchorX >= anchorRect.left - 2 &&
          anchorX <= anchorRect.right + 2 &&
          anchorY >= anchorRect.top - 2 &&
          anchorY <= anchorRect.bottom + 2;
        if (!isWithinAnchor) {
          anchorX = anchorRect.right - 8;
          anchorY = anchorRect.top + Math.min(Math.max(anchorRect.height / 2, 14), Math.max(anchorRect.height - 8, 14));
        }
      }
      if (!Number.isFinite(anchorX) || !Number.isFinite(anchorY)) {
        anchorX = anchorRect ? (anchorRect.left + anchorRect.right) / 2 : (containerRect.left + containerRect.right) / 2;
        anchorY = anchorRect ? (anchorRect.top + anchorRect.bottom) / 2 : (containerRect.top + containerRect.bottom) / 2;
      }

      const normalizedSpaceRight = containerRect.right - anchorX - padding;
      const normalizedSpaceLeft = anchorX - containerRect.left - padding;
      const normalizedSpaceBelow = containerRect.bottom - anchorY - padding;
      const normalizedSpaceAbove = anchorY - containerRect.top - padding;

      let left = anchorX + offset;
      if (normalizedSpaceRight < width + offset && normalizedSpaceLeft >= width + offset) {
        left = anchorX - width - offset;
      }
      left = Math.min(maxLeft, Math.max(padding, left - containerRect.left));

      const clickLowerHalf =
        Boolean(anchorRect) && clientY >= anchorRect.top + anchorRect.height * 0.5;
      let top;
      if (clickLowerHalf) {
        top = anchorY - height - offset;
        if (normalizedSpaceAbove < height + offset && normalizedSpaceBelow >= height + offset) {
          top = anchorY + offset;
        }
      } else {
        top = anchorY + offset;
        if (normalizedSpaceBelow < height + offset && normalizedSpaceAbove >= height + offset) {
          top = anchorY - height - offset;
        }
      }
      top = Math.min(maxTop, Math.max(padding, top - containerRect.top));

      fileContextToolbar.style.left = `${left}px`;
      fileContextToolbar.style.top = `${top}px`;
      fileContextToolbar.style.visibility = "";

      updateFileActionState();
    }

    function hideMediaContextMenus() {
      hideFileContextMenu();
      hideVideoContextMenu();
      hideImageContextMenu();
    }

    function syncContextToolbars() {
      const hasTableContext = getTableTargetCells().length > 0 || Boolean(activeTableCell);
      if (!hasTableContext && tableContextToolbar?.dataset.manualOpen === "true") {
        hideTableContextMenu();
      }

      updateTableActionState();
      syncTableStyleControls();

      const keepImageContextAtPointer =
        Boolean(activeImageBlock && imageContextToolbar?.dataset.manualOpen === "true");
      if (!keepImageContextAtPointer) {
        delete imageContextToolbar?.dataset?.manualOpen;
        hideContextToolbar(imageContextToolbar);
        setActiveImageBlock(null);
      }
      const keepVideoContextAtPointer =
        Boolean(activeVideoBlock && videoContextToolbar?.dataset.manualOpen === "true");
      if (!keepVideoContextAtPointer) {
        delete videoContextToolbar?.dataset?.manualOpen;
        hideContextToolbar(videoContextToolbar);
        setActiveVideoBlock(null);
      }
      const keepFileContextAtPointer =
        Boolean(activeFileBlock && fileContextToolbar?.dataset.manualOpen === "true");
      if (!keepFileContextAtPointer) {
        delete fileContextToolbar?.dataset?.manualOpen;
        hideContextToolbar(fileContextToolbar);
        setActiveFileBlock(null);
      }
      updateImageActionState();
      updateVideoActionState();
      updateFileActionState();
    }

    

    

    function createTableBlockElement(config) {
      const block = document.createElement("div");
      block.className = "table-wrap table-block ee-block ee-block-table";
      block.dataset.outlineLabel = t("blockLabels.table");
      block.dataset.blockId = nextBlockId("table");
      block.dataset.overflowMode = config.overflowMode || "scroll";
      block.dataset.cornerStyle = "square";
      block.style.setProperty("--table-cell-min-width", "30px");
      block.setAttribute("contenteditable", "false");

      const viewport = document.createElement("div");
      viewport.className = "table-wrap__viewport";
      viewport.setAttribute("contenteditable", "false");

      const table = document.createElement("table");
      table.className = "editor-table";
      table.setAttribute("contenteditable", "false");

      const colgroup = document.createElement("colgroup");
      for (let index = 0; index < config.colCount; index += 1) {
        const col = document.createElement("col");
        col.style.width = `${config.cellMinWidth || 160}px`;
        colgroup.appendChild(col);
      }
      table.appendChild(colgroup);

      const tbody = document.createElement("tbody");
      for (let rowIndex = 0; rowIndex < config.rowCount; rowIndex += 1) {
        const row = document.createElement("tr");
        for (let colIndex = 0; colIndex < config.colCount; colIndex += 1) {
          row.appendChild(createTableCell("td", `${t("common.cellContentPrefix")} ${rowIndex + 1}-${colIndex + 1}`, config));
        }
        tbody.appendChild(row);
      }

      table.appendChild(tbody);
      viewport.appendChild(table);
      block.appendChild(viewport);
      return block;
    }

    

    function buildTableMatrix(table) {
      if (!table) {
        return {
          table: null,
          rows: [],
          matrix: [],
          columnCount: 0,
          infoMap: new Map(),
        };
      }

      const rows = Array.from(table.rows || []);
      const matrix = [];
      const infoMap = new Map();

      rows.forEach((row, rowIndex) => {
        matrix[rowIndex] = matrix[rowIndex] || [];
        let columnIndex = 0;

        Array.from(row.children).forEach((cell) => {
          while (matrix[rowIndex][columnIndex]) {
            columnIndex += 1;
          }

          const rowSpan = Math.max(1, parseInteger(cell.getAttribute("rowspan"), 1));
          const colSpan = Math.max(1, parseInteger(cell.getAttribute("colspan"), 1));
          const info = {
            cell,
            table,
            row,
            rowIndex,
            colIndex: columnIndex,
            rowSpan,
            colSpan,
          };

          infoMap.set(cell, info);

          for (let rowOffset = 0; rowOffset < rowSpan; rowOffset += 1) {
            const targetRowIndex = rowIndex + rowOffset;
            matrix[targetRowIndex] = matrix[targetRowIndex] || [];

            for (let colOffset = 0; colOffset < colSpan; colOffset += 1) {
              matrix[targetRowIndex][columnIndex + colOffset] = {
                cell,
                isAnchor: rowOffset === 0 && colOffset === 0,
                anchorRowIndex: rowIndex,
                anchorColIndex: columnIndex,
              };
            }
          }

          columnIndex += colSpan;
        });
      });

      const columnCount = matrix.reduce((max, row) => Math.max(max, row?.length || 0), 0);

      return {
        table,
        rows,
        matrix,
        columnCount,
        infoMap,
      };
    }

    function getTableSelectionBounds(cells = getTableTargetCells()) {
      const uniqueCells = Array.from(new Set((cells || []).filter(Boolean)));
      if (!uniqueCells.length) return null;

      const firstTable = uniqueCells[0].closest?.("table");
      if (!firstTable) return null;

      const matrixData = buildTableMatrix(firstTable);
      const infos = uniqueCells
        .map((cell) => matrixData.infoMap.get(cell))
        .filter(Boolean);

      if (infos.length !== uniqueCells.length) return null;
      if (!infos.every((info) => info.table === firstTable)) return null;

      const top = Math.min(...infos.map((info) => info.rowIndex));
      const bottom = Math.max(...infos.map((info) => info.rowIndex + info.rowSpan - 1));
      const left = Math.min(...infos.map((info) => info.colIndex));
      const right = Math.max(...infos.map((info) => info.colIndex + info.colSpan - 1));

      return {
        table: firstTable,
        infos,
        matrixData,
        top,
        bottom,
        left,
        right,
      };
    }

    function getCellColumnIndex(cell) {
      const table = cell?.closest?.("table");
      if (!table) return -1;
      return buildTableMatrix(table).infoMap.get(cell)?.colIndex ?? -1;
    }

    function getCellAtColumn(row, columnIndex) {
      const table = row?.closest?.("table");
      if (!table) return null;
      const matrixData = buildTableMatrix(table);
      const rowIndex = matrixData.rows.indexOf(row);
      if (rowIndex < 0) return null;
      return matrixData.matrix[rowIndex]?.[columnIndex]?.cell || null;
    }

    function getTableCellInfo(cell) {
      const table = cell?.closest?.("table");
      if (!table) return null;
      return buildTableMatrix(table).infoMap.get(cell) || null;
    }

    function getMergeSelectionState(cells = getTableTargetCells()) {
      const uniqueCells = Array.from(new Set((cells || []).filter(Boolean)));
      if (uniqueCells.length < 2) {
        return { mergeable: false, cells: uniqueCells };
      }

      const bounds = getTableSelectionBounds(uniqueCells);
      if (!bounds) {
        return { mergeable: false, cells: uniqueCells };
      }

      const selectedSet = new Set(uniqueCells);
      for (let rowIndex = bounds.top; rowIndex <= bounds.bottom; rowIndex += 1) {
        for (let colIndex = bounds.left; colIndex <= bounds.right; colIndex += 1) {
          const entry = bounds.matrixData.matrix[rowIndex]?.[colIndex];
          if (!entry || !selectedSet.has(entry.cell)) {
            return { mergeable: false, cells: uniqueCells, table: bounds.table };
          }
        }
      }

      const infos = bounds.infos
        .slice()
        .sort((leftInfo, rightInfo) => {
          if (leftInfo.rowIndex !== rightInfo.rowIndex) {
            return leftInfo.rowIndex - rightInfo.rowIndex;
          }
          return leftInfo.colIndex - rightInfo.colIndex;
        });

      return {
        mergeable: true,
        cells: uniqueCells,
        infos,
        table: bounds.table,
        bounds,
      };
    }

    function findNextAnchorCellInRow(matrixData, row, rowIndex, columnIndex) {
      const visited = new Set();
      for (let cursor = columnIndex; cursor < matrixData.columnCount; cursor += 1) {
        const entry = matrixData.matrix[rowIndex]?.[cursor];
        if (!entry || visited.has(entry.cell)) continue;
        visited.add(entry.cell);
        const info = matrixData.infoMap.get(entry.cell);
        if (!info) continue;
        if (entry.cell.parentElement === row && info.colIndex >= columnIndex) {
          return entry.cell;
        }
      }
      return null;
    }

    function syncTableWidthMode(table) {
      if (!table) return;
      const tableBlock = table.closest(".table-wrap");
      if (tableBlock?.dataset.overflowMode === "fit") {
        table.style.width = "100%";
        table.style.minWidth = "100%";
        table.style.tableLayout = "fixed";
        return;
      }
      syncScrollableTableWidth(table);
    }

    function insertTableRowAtIndex(insertionIndex, bounds) {
      if (!bounds?.table) return;

      const table = bounds.table;
      const matrixData = buildTableMatrix(table);
      const section = matrixData.rows[0]?.parentElement || table.tBodies[0] || table;
      const referenceRow = matrixData.rows[insertionIndex] || null;
      const sampleRow = matrixData.rows[Math.min(insertionIndex, Math.max(matrixData.rows.length - 1, 0))];
      const rowHeight = Math.round(sampleRow?.getBoundingClientRect().height || parseInteger(sampleRow?.style.height, 44) || 44);
      const newRow = document.createElement("tr");
      newRow.style.height = `${Math.max(24, rowHeight)}px`;

      const expandedCells = new Set();
      const createdCells = [];

      for (let colIndex = 0; colIndex < matrixData.columnCount; colIndex += 1) {
        const probeEntry = matrixData.matrix[insertionIndex]?.[colIndex]
          || matrixData.matrix[insertionIndex - 1]?.[colIndex]
          || null;
        const probeInfo = probeEntry ? matrixData.infoMap.get(probeEntry.cell) : null;
        const coversInsertion = probeInfo
          && probeInfo.rowIndex < insertionIndex
          && probeInfo.rowIndex + probeInfo.rowSpan > insertionIndex;

        if (coversInsertion) {
          if (!expandedCells.has(probeInfo.cell)) {
            probeInfo.cell.rowSpan = probeInfo.rowSpan + 1;
            expandedCells.add(probeInfo.cell);
          }
          continue;
        }

        const newCell = createTableCell("td", "", { rowHeight });
        newRow.appendChild(newCell);
        createdCells.push(newCell);
      }

      section.insertBefore(newRow, referenceRow || null);
      selectedTableCells = [];
      setActiveTableCell(createdCells[0] || bounds.infos[0]?.cell || null);
      syncTableWidthMode(table);
      syncAll();
    }

    function addTableRowBefore(cell = activeTableCell || getNearestTableCell()) {
      const bounds = getTableSelectionBounds(getTableTargetCells().length ? getTableTargetCells() : [cell].filter(Boolean));
      if (!bounds) return;
      insertTableRowAtIndex(bounds.top, bounds);
    }

    function addTableRowAfter(cell = activeTableCell || getNearestTableCell()) {
      const bounds = getTableSelectionBounds(getTableTargetCells().length ? getTableTargetCells() : [cell].filter(Boolean));
      if (!bounds) return;
      insertTableRowAtIndex(bounds.bottom + 1, bounds);
    }

    function insertTableColumnAtIndex(insertionIndex, bounds) {
      if (!bounds?.table) return;

      const table = bounds.table;
      const matrixData = buildTableMatrix(table);
      const colgroup = ensureTableColGroup(table);
      const widths = getCurrentTableColumnWidths(table);
      const sourceWidth = widths[insertionIndex] || widths[insertionIndex - 1] || 160;
      const newCol = document.createElement("col");
      newCol.style.width = `${Math.max(30, sourceWidth)}px`;
      colgroup.insertBefore(newCol, colgroup.children[insertionIndex] || null);

      const expandedCells = new Set();
      const createdCells = [];

      matrixData.rows.forEach((row, rowIndex) => {
        const probeEntry = matrixData.matrix[rowIndex]?.[insertionIndex]
          || matrixData.matrix[rowIndex]?.[insertionIndex - 1]
          || null;
        const probeInfo = probeEntry ? matrixData.infoMap.get(probeEntry.cell) : null;
        const coversInsertion = probeInfo
          && probeInfo.colIndex < insertionIndex
          && probeInfo.colIndex + probeInfo.colSpan > insertionIndex;

        if (coversInsertion) {
          if (!expandedCells.has(probeInfo.cell)) {
            probeInfo.cell.colSpan = probeInfo.colSpan + 1;
            expandedCells.add(probeInfo.cell);
          }
          return;
        }

        const rowHeight = Math.round(row.getBoundingClientRect().height || parseInteger(row.style.height, 44) || 44);
        const newCell = createTableCell("td", "", { rowHeight });
        const referenceCell = findNextAnchorCellInRow(matrixData, row, rowIndex, insertionIndex);
        row.insertBefore(newCell, referenceCell || null);
        createdCells.push(newCell);
      });

      selectedTableCells = [];
      setActiveTableCell(createdCells[0] || bounds.infos[0]?.cell || null);
      syncTableWidthMode(table);
      syncAll();
    }

    function addTableColumnBefore(cell = activeTableCell || getNearestTableCell()) {
      const bounds = getTableSelectionBounds(getTableTargetCells().length ? getTableTargetCells() : [cell].filter(Boolean));
      if (!bounds) return;
      insertTableColumnAtIndex(bounds.left, bounds);
    }

    function addTableColumnAfter(cell = activeTableCell || getNearestTableCell()) {
      const bounds = getTableSelectionBounds(getTableTargetCells().length ? getTableTargetCells() : [cell].filter(Boolean));
      if (!bounds) return;
      insertTableColumnAtIndex(bounds.right + 1, bounds);
    }

    function mergeSelectedTableCells(cells = getTableTargetCells()) {
      const mergeState = getMergeSelectionState(cells);
      if (!mergeState.mergeable) {
        window.alert(t("alerts.mergeRequiresRectangle"));
        return;
      }

      const { bounds, table, infos } = mergeState;
      const matrixData = buildTableMatrix(table);
      const baseCell = matrixData.matrix[bounds.top]?.[bounds.left]?.cell || infos[0]?.cell;
      if (!baseCell) return;

      const mergedText = infos
        .map((info) => (info.cell.textContent || "").trim())
        .filter(Boolean)
        .join("\n");

      infos.forEach((info) => {
        if (info.cell !== baseCell) {
          info.cell.remove();
        }
      });

      const width = bounds.right - bounds.left + 1;
      const height = bounds.bottom - bounds.top + 1;

      if (width > 1) {
        baseCell.colSpan = width;
      } else {
        baseCell.removeAttribute("colspan");
      }

      if (height > 1) {
        baseCell.rowSpan = height;
      } else {
        baseCell.removeAttribute("rowspan");
      }

      if (mergedText) {
        baseCell.textContent = mergedText;
      }

      selectedTableCells = [];
      setActiveTableCell(baseCell);
      syncTableWidthMode(table);
      syncAll();
    }

    function splitTableCell(cell = activeTableCell || getNearestTableCell()) {
      const targetCell = cell || getTableTargetCells()[0];
      if (!targetCell) return;

      const table = targetCell.closest("table");
      if (!table) return;

      const matrixData = buildTableMatrix(table);
      const info = matrixData.infoMap.get(targetCell);
      if (!info) return;

      if (info.colSpan === 1 && info.rowSpan === 1) {
        return;
      }

      targetCell.removeAttribute("colspan");
      targetCell.removeAttribute("rowspan");

      for (let rowIndex = info.rowIndex; rowIndex < info.rowIndex + info.rowSpan; rowIndex += 1) {
        const row = matrixData.rows[rowIndex];
        if (!row) continue;

        for (let colIndex = info.colIndex + info.colSpan - 1; colIndex >= info.colIndex; colIndex -= 1) {
          if (rowIndex === info.rowIndex && colIndex === info.colIndex) {
            continue;
          }

          const clone = createTableCell(targetCell.tagName.toLowerCase(), "", {
            rowHeight: Math.round(row.getBoundingClientRect().height || parseInteger(row.style.height, 44) || 44),
          });
          clone.style.cssText = targetCell.style.cssText;
          clone.style.minWidth = "30px";

          const referenceCell = findNextAnchorCellInRow(matrixData, row, rowIndex, colIndex + 1);
          row.insertBefore(clone, referenceCell || null);
        }
      }

      selectedTableCells = [];
      setActiveTableCell(targetCell);
      syncTableWidthMode(table);
      syncAll();
    }

    function handleImageContextAction(action) {
      if (!action || !activeImageBlock) return;
      if (action === "edit") {
        const block = activeImageBlock;
        hideMediaContextMenus();
        openImageEditModal(block);
      }
    }

    function handleVideoContextAction(action) {
      if (!action || !activeVideoBlock) return;
      if (action === "edit") {
        const block = activeVideoBlock;
        hideMediaContextMenus();
        openVideoEditModal(block);
      }
    }

    function deleteAttachmentBlock(block) {
      if (!block?.matches?.(".attachment-card") || !editor.contains(block)) return;
      hideFileContextMenu();
      // #region agent log
      fetch("http://127.0.0.1:7409/ingest/a6c37aa4-5362-4649-b46c-eb957ab3d12b", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Debug-Session-Id": "6cf66e" },
        body: JSON.stringify({
          sessionId: "6cf66e",
          location: "deleteAttachmentBlock",
          message: "attachment removed",
          data: { hypothesisId: "H-editor", blockId: block.dataset?.blockId || "" },
          timestamp: Date.now(),
        }),
      }).catch(() => {});
      // #endregion
      const nextFocusTarget = block.nextElementSibling;
      block.remove();
      if (nextFocusTarget) {
        placeCaretAfterNode(nextFocusTarget);
      } else {
        ensureTrailingEditableParagraph();
        placeCaretAtEnd();
      }
      syncAll();
    }

    function handleFileContextAction(action) {
      if (!action || !activeFileBlock) return;
      if (action === "remove") {
        deleteAttachmentBlock(activeFileBlock);
      }
    }
    
    function handleCodeInsert() {
      openModal({
        title: t("modal.sourceCodeInsertTitle"),
        description: t("modal.sourceCodeInsertDescription"),
        submitLabel: t("modal.sourceCodeInsertSubmit"),
        fields: [
          {
            name: "language",
            label: t("common.language"),
            type: "select",
            value: "javascript",
            options: [
              { value: "html", label: t("codeLanguage.html") },
              { value: "css", label: t("codeLanguage.css") },
              { value: "javascript", label: t("codeLanguage.javascript") },
              { value: "json", label: t("codeLanguage.json") },
              { value: "bash", label: t("codeLanguage.bash") },
              { value: "plaintext", label: t("codeLanguage.plaintext") },
            ],
          },
          { name: "code", label: t("common.code"), type: "textarea", required: true, placeholder: "<section>Hello world</section>" },
        ],
        onSubmit: async ({ language, code }) => {
          if (!code) return;
    
          insertHtmlAtSelection(`
            <pre class="code-block" data-language="${escapeHtml(language)}" data-outline-label="${escapeHtml(t("blockLabels.sourceCode"))}" data-block-id="${nextBlockId("code")}"><code>${escapeHtml(code)}</code></pre>
            <p><br></p>
          `);
          syncAll();
        },
      });
    }
    
    function handleLinkInsert() {
      const selection = getEditorSelection();
      const selectedText = selection && selection.toString().trim();
    
      openModal({
        title: t("modal.linkInsertTitle"),
        description: t("modal.linkInsertDescription"),
        submitLabel: t("modal.linkInsertSubmit"),
        fields: [
          { name: "text", label: t("common.displayText"), type: "text", value: selectedText || "", placeholder: t("modal.linkTextPlaceholder") },
          { name: "url", label: t("common.linkUrl"), type: "url", required: true, placeholder: "https://example.com" },
        ],
        onSubmit: async ({ text, url }) => {
          const safeUrl = validateRequiredUrl(url, sanitizeLinkUrl, t("common.linkUrl"));
          if (!safeUrl) return;
          restoreSelectionForInsertion();
    
          const currentSelection = getEditorSelection();
          const hasSelection = currentSelection && currentSelection.toString().trim();
    
          if (hasSelection) {
            document.execCommand("createLink", false, safeUrl);
          } else {
            insertHtmlAtSelection(`<a href="${escapeHtml(safeUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(text || safeUrl)}</a>`);
          }
    
          const anchor = Array.from(editor.querySelectorAll("a")).find((element) => {
            return element.getAttribute("href") === safeUrl || element.href === safeUrl;
          });
          if (anchor) {
            anchor.target = "_blank";
            anchor.rel = "noopener noreferrer";
          }
    
          syncAll();
        },
      });
    }
    
    function handleLinkRemove() {
      ensureEditableSurface();
      restoreSelection();
    
      try {
        document.execCommand("unlink", false);
      } catch (error) {
        console.warn("unlink command skipped", error);
      }
    
      const anchors = getSelectedAnchors();
      anchors.forEach((anchor) => {
        if (editor.contains(anchor)) {
          unwrapElement(anchor);
        }
      });
    
      editor.focus();
      saveSelection();
      syncToolbarState();
      syncAll();
    }
    
    function handleFileInsert() {
      const canUploadFile = hasUploadOptions("file");
      openModal({
        title: t("modal.fileInsertTitle"),
        description: `${canUploadFile
          ? t("modal.fileInsertDescriptionUpload")
          : t("modal.fileInsertDescriptionUrlOnly")}`,
        submitLabel: t("modal.fileInsertSubmit"),
        fields: [
          ...(canUploadFile
            ? [{ name: "file", label: t("modal.fileUploadLabel"), type: "file", hint: getUploadHint("file") }]
            : []),
          { name: "name", label: t("common.fileName"), type: "text", placeholder: t("modal.fileNamePlaceholder") },
          { name: "url", label: t("common.downloadUrl"), type: "url", placeholder: "https://example.com/file.pdf", hint: getUploadHint("file") },
          { name: "description", label: t("common.description"), type: "text", placeholder: t("modal.fileDescriptionPlaceholder") },
        ],
        onSubmit: async ({ file, name, url, description }) => {
          if (!file && !url) return;

          let href = "";
          let uploadedAsset = null;

          if (file) {
            if (!validateUploadFileSize("file", file)) {
              return;
            }

            try {
              uploadedAsset = await uploadFileViaAjax("file", file);
              href = uploadedAsset.url;
            } catch (error) {
              showUploadFailure("file", error);
              return;
            }
          } else {
            href = validateRequiredUrl(url, sanitizeAssetUrl, t("common.downloadUrl"));
          }

          if (!href) {
            return;
          }

          const label = name || uploadedAsset?.name || file?.name || t("modal.attachedFile");
          const sub = description || (file ? `${formatBytes(uploadedAsset?.size || file.size)}` : t("modal.externalLinkFile"));

          insertHtmlAtSelection(`
            <div class="attachment-card ee-block ee-block-file" data-outline-label="${escapeHtml(t("blockLabels.file"))}" data-block-id="${nextBlockId("file")}" contenteditable="false">
              <div class="attachment-card__icon">FILE</div>
              <div class="attachment-card__meta">
                <span class="attachment-card__name">${escapeHtml(label)}</span>
                <span class="attachment-card__sub">${escapeHtml(sub)}</span>
              </div>
              <a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer" download="${escapeHtml(label)}">${escapeHtml(t("common.download"))}</a>
            </div>
            <p><br></p>
          `);
          syncAll();
        },
      });
    }
    
    function sanitizePreviewMarkup(html) {
      return html.replace(/></g, ">\n<").replace(/\n{3,}/g, "\n\n").trim();
    }
    
    function getOutlineItems() {
      const items = [];
      const blockSelector = ["h1", "h2", "h3", ".quote-block", "figure", ".embed-block", ".attachment-card", ".table-wrap", ".code-block", "hr"].join(", ");
    
      editor.querySelectorAll(blockSelector).forEach((node) => {
        if (!node.dataset.blockId) {
          const prefix = node.tagName ? node.tagName.toLowerCase() : "node";
          node.dataset.blockId = nextBlockId(prefix);
        }
    
        let label = "";
        let meta = "";
    
        if (node.matches("h1, h2, h3")) {
          label = node.textContent.trim() || t("outline.title");
          meta = node.tagName;
        } else if (node.matches(".quote-block")) {
          label = node.querySelector("p")?.textContent.trim() || t("outline.quote");
          meta = t("blockLabels.quote");
        } else if (node.matches("figure")) {
          label = node.querySelector("figcaption")?.textContent.trim() || t("outline.insertedImage");
          meta = t("blockLabels.image");
        } else if (node.matches(".embed-block")) {
          label = node.querySelector(".embed-block__caption")?.textContent.trim() || t("outline.insertedVideo");
          meta = t("blockLabels.video");
        } else if (node.matches(".attachment-card")) {
          label = node.querySelector(".attachment-card__name")?.textContent.trim() || t("outline.attachedFile");
          meta = t("blockLabels.file");
        } else if (node.matches(".table-wrap")) {
          label = t("outline.tableLabel", {
            rows: node.querySelectorAll("tbody tr").length + 1,
            cols: node.querySelectorAll("tr:first-child th, tr:first-child td").length,
          });
          meta = t("blockLabels.table");
        } else if (node.matches(".code-block")) {
          label = node.textContent.trim().split("\n")[0] || t("outline.codeBlock");
          meta = t("blockLabels.sourceCode");
        } else if (node.matches("hr")) {
          label = t("outline.divider");
          meta = t("outline.block");
        }
    
        items.push({ id: node.dataset.blockId, label: label.slice(0, 42), meta });
      });
    
      return items;
    }
    
    function syncOutline() {
      const outlineList = document.querySelector("#outlineList");
      const outlineCount = document.querySelector("#outlineCount");
      if (!outlineList || !outlineCount) return;
    
      const items = getOutlineItems();
      outlineList.innerHTML = "";
      outlineCount.textContent = String(items.length);
    
      if (!items.length) {
        const empty = document.createElement("li");
        empty.className = "outline-list__empty";
        empty.textContent = t("outline.empty");
        outlineList.appendChild(empty);
        return;
      }
    
      items.forEach((item) => {
        const listItem = document.createElement("li");
        const button = document.createElement("button");
        button.type = "button";
        button.dataset.targetId = item.id;
        button.innerHTML = `
          <span>${escapeHtml(item.label || t("outline.emptyContent"))}</span>
          <span class="outline-item__meta">${escapeHtml(item.meta)}</span>
        `;
        listItem.appendChild(button);
        outlineList.appendChild(listItem);
      });
    }
    
    function syncStats() {
      const text = editor.textContent.replace(/\s+/g, " ").trim();
      const characters = text.length;
      statsStatus.textContent = t("status.characters", { count: characters });
      statsStatus.textContent = ``;
    }
    
    function syncSelectionStatus() {
      const selection = getEditorSelection();
      if (!selection || !selection.rangeCount || !editor.contains(selection.anchorNode)) {
        selectionStatus.textContent = t("status.paragraphReady");
        return;
      }
    
      const node = selection.anchorNode.nodeType === Node.TEXT_NODE ? selection.anchorNode.parentElement : selection.anchorNode;
      const block = node.closest("h1, h2, h3, p, blockquote, pre, li, td, th");
      if (!block) {
        selectionStatus.textContent = t("status.paragraphReady");
        return;
      }
    
      if (block.tagName === "BLOCKQUOTE" && !block.classList.contains("quote-block")) {
        selectionStatus.textContent = t("status.indent");
        return;
      }
    
      const map = {
        H1: t("status.heading1"),
        H2: t("status.heading2"),
        H3: t("status.heading3"),
        P: t("status.body"),
        BLOCKQUOTE: t("status.quote"),
        PRE: t("status.sourceCode"),
        LI: t("status.list"),
        TD: t("status.tableCell"),
        TH: t("status.tableHeader"),
      };
    
      selectionStatus.textContent = t("status.editing", {
        label: map[block.tagName] || block.tagName,
      });
    }
    
    function syncPreview() {
      htmlPreview.textContent = sanitizePreviewMarkup(getEditorMarkupForOutput());
    }
    
    function syncFontSizeControl() {
      if (!fontSizeSelect) {
        return;
      }

      const tableCells = !editingTableCell ? getTableStyleTargetCells() : [];
      const sampleTableCell = tableCells[0] || (!editingTableCell ? activeTableCell : null);
      if (sampleTableCell) {
        const typographySource = getTableCellTypographySource(sampleTableCell);
        const computed = window.getComputedStyle(typographySource);
        const tableFontSizePx = Number.parseInt(typographySource.style.fontSize || computed.fontSize, 10) || 16;
        const sizeId = mapPxToNearestFontSizeId(tableFontSizePx);
        syncSelectControlValue(fontSizeSelect, sizeId, `${tableFontSizePx}px`);
        return;
      }

      const dynamicOption = fontSizeSelect.querySelector("[data-dynamic-font-size]");
      if (dynamicOption) {
        dynamicOption.remove();
      }

      const range = getCurrentRange();
      const referenceNode = getRangeReferenceNode(range);
      const referenceElement =
        referenceNode && editor.contains(referenceNode)
          ? referenceNode.nodeType === Node.TEXT_NODE
            ? referenceNode.parentElement
            : referenceNode
          : editor;

      const sizeFromClass = findFontSizeIdFromElement(referenceElement);
      if (sizeFromClass) {
        fontSizeSelect.value = sizeFromClass;
        return;
      }

      const fontSize = window.getComputedStyle(referenceElement || editor).fontSize;
      const numericFontSize = Number.parseInt(fontSize, 10) || 16;
      const sizeId = mapPxToNearestFontSizeId(numericFontSize);
      const existingOption = Array.from(fontSizeSelect.options).find((option) => option.value === sizeId);

      if (existingOption) {
        fontSizeSelect.value = sizeId;
        return;
      }

      const option = document.createElement("option");
      option.value = String(numericFontSize);
      option.textContent = `${numericFontSize}px`;
      option.dataset.dynamicFontSize = "true";
      option.selected = true;
      fontSizeSelect.appendChild(option);
    }
    
    function syncToolbarState() {
      const tableCells = !editingTableCell ? getTableStyleTargetCells() : [];
      const tableStyleMode = tableCells.length > 0;
      const sampleTableCell = tableCells[0] || (!editingTableCell ? activeTableCell : null);

      if (fontFamilySelect) {
        if (sampleTableCell) {
          const typographySource = getTableCellTypographySource(sampleTableCell);
          const computed = window.getComputedStyle(typographySource);
          fontFamilySelect.value = resolveTableFontFamilyValue(
            typographySource.style.fontFamily || computed.fontFamily,
            fontFamilySelect,
          );
        } else {
          const range = getCurrentRange();
          const referenceNode = getRangeReferenceNode(range);
          const referenceElement =
            referenceNode && editor.contains(referenceNode)
              ? referenceNode.nodeType === Node.TEXT_NODE
                ? referenceNode.parentElement
                : referenceNode
              : editor;
          const fontId = findFontFamilyIdFromElement(referenceElement);
          if (fontId) {
            fontFamilySelect.value = fontId;
          }
        }
      }

      if (textColorInput && sampleTableCell) {
        const typographySource = getTableCellTypographySource(sampleTableCell);
        const computed = window.getComputedStyle(typographySource);
        const nextTextColor = normalizeColorOrEmpty(typographySource.style.color || computed.color) || "#232629";
        textColorInput.value = nextTextColor;
        updateColorChip(textColorChip, nextTextColor);
      }

      document.querySelectorAll("[data-command]").forEach((button) => {
        const command = button.dataset.command;
        if (tableStyleMode) {
          let isActive = false;
          if (command === "bold") isActive = isTableCellToggleStyleActive("bold", tableCells);
          if (command === "italic") isActive = isTableCellToggleStyleActive("italic", tableCells);
          if (command === "underline") isActive = isTableCellToggleStyleActive("underline", tableCells);
          if (command === "strikeThrough") isActive = isTableCellToggleStyleActive("strike", tableCells);
          if (["justifyLeft", "justifyCenter", "justifyRight"].includes(command)) {
            const alignValue = command === "justifyLeft" ? "left" : command === "justifyCenter" ? "center" : "right";
            isActive = tableCells.every((cell) => {
              const computed = window.getComputedStyle(cell);
              return (cell.style.textAlign || computed.textAlign || "left") === alignValue;
            });
          }
          button.classList.toggle("is-active", isActive);
          return;
        }

        try {
          const activeCommands = ["bold", "italic", "underline", "strikeThrough", "insertUnorderedList", "insertOrderedList", "subscript", "superscript"];
          if (activeCommands.includes(command)) {
            button.classList.toggle("is-active", document.queryCommandState(command));
          } else {
            button.classList.remove("is-active");
          }
        } catch (error) {
          button.classList.remove("is-active");
        }
      });
    
      const linkActive = isSelectionInsideLink();
      document.querySelectorAll("[data-link-action='unlink']").forEach((button) => {
        button.classList.toggle("is-active", linkActive);
        button.disabled = !linkActive;
      });

      syncContextToolbars();
    }
    
    function syncAll() {
      removeEmptyEditorBlocks(editor);
      removeEmptyEditorStructuralWrappers(editor);
      normalizeMisnestedEditorBlocks(editor);
      repairImageFigureStrayContent(editor);
      normalizeAdjacentChromeBlockSpacers(editor);
      sanitizePlainTextOnlyRegions(editor);
      ensureLeadingEditableParagraph();
      ensureTrailingEditableParagraph();
      ensureImageGalleryContenteditableShells(editor);
      ensureTableContenteditableShells(editor);
      stripParagraphLineHeightStyles();
      syncTableCellEditability();
      syncOutline();
      syncStats();
      syncSelectionStatus();
      syncFontSizeControl();
      syncPreview();
      syncContextToolbars();
      notifyEasyEditorHostHeight();
    }
    
    function notifyEasyEditorHostHeight() {
      const height = Math.max(
        document.documentElement?.scrollHeight || 0,
        document.body?.scrollHeight || 0,
        document.querySelector(".editor-shell")?.scrollHeight || 0,
      );
    
      notifyEasyEditorHost("resize", { height });
    }
    
    function moveCaretToEditorEndIfBackgroundClick(event) {
      if (event.target !== editor) return;
    
      ensureTrailingEditableParagraph();
      const lastElement = editor.lastElementChild;
      if (!lastElement) {
        placeCaretAtEnd();
        return;
      }
    
      const lastRect = lastElement.getBoundingClientRect();
      if (event.clientY >= lastRect.bottom - 4) {
        placeCaretAtEnd();
        syncSelectionStatus();
      }
    }
    
    function insertHelpSheet() {
      const content = helpTemplate.content.cloneNode(true);
      openModal({
        title: t("modal.guideTitle"),
        description: t("modal.guideDescription"),
        fields: [],
        submitLabel: t("common.close"),
        onSubmit: async () => {},
      });
    
      modalForm.innerHTML = "";
      modalForm.appendChild(content);
    
      const actions = document.createElement("div");
      actions.className = "modal-actions";
      actions.innerHTML = `<button class="primary-button" type="button" data-modal-close>${escapeHtml(t("common.close"))}</button>`;
      modalForm.appendChild(actions);
    }
    
    function openQuickInsertSheet() {
      openModal({
        title: t("modal.quickInsertTitle"),
        description: t("modal.quickInsertDescription"),
        fields: [],
        submitLabel: t("common.close"),
        onSubmit: async () => {},
      });
    
      modalForm.innerHTML = `
        <div class="quick-actions">
          <button class="quick-action" type="button" data-sheet-insert="image">${escapeHtml(t("toolbar.image"))}</button>
          <button class="quick-action" type="button" data-sheet-insert="video">${escapeHtml(t("toolbar.video"))}</button>
          <button class="quick-action" type="button" data-sheet-insert="file">${escapeHtml(t("toolbar.file"))}</button>
          <button class="quick-action" type="button" data-sheet-insert="link">${escapeHtml(t("toolbar.link"))}</button>
          <button class="quick-action" type="button" data-sheet-insert="quote">${escapeHtml(t("toolbar.quote"))}</button>
          <button class="quick-action" type="button" data-sheet-insert="table">${escapeHtml(t("toolbar.table"))}</button>
          <button class="quick-action" type="button" data-sheet-insert="divider">${escapeHtml(t("toolbar.divider"))}</button>
        </div>
        <div class="modal-actions">
          <button class="primary-button" type="button" data-modal-close>${escapeHtml(t("common.close"))}</button>
        </div>
      `;
    
      modalForm.querySelectorAll("[data-sheet-insert]").forEach((button) => {
        button.addEventListener("click", () => {
          closeModal();
          const action = button.dataset.sheetInsert;
          const actions = {
            image: handleImageInsert,
            video: handleVideoInsert,
            quote: handleQuoteInsert,
            divider: handleDividerInsert,
            link: handleLinkInsert,
            file: handleFileInsert,
            code: handleCodeInsert,
            table: handleTableInsert,
          };
          actions[action]?.();
        });
      });
    }
    
    configureTableContextToolbar();

    document.querySelectorAll("button").forEach((button) => {
      button.addEventListener("mousedown", (event) => {
        if (button.type === "button") {
          event.preventDefault();
        }
      });
    });
    
    document.querySelectorAll("[data-insert]").forEach((button) => {
      button.addEventListener("click", () => {
        const action = button.dataset.insert;
        const actions = {
          image: handleImageInsert,
          video: handleVideoInsert,
          quote: handleQuoteInsert,
          divider: handleDividerInsert,
          link: handleLinkInsert,
          file: handleFileInsert,
          code: handleCodeInsert,
          table: handleTableInsert,
        };
    
        actions[action]?.();
      });
    });

    document.querySelectorAll("[data-table-action]").forEach((button) => {
      button.addEventListener("mousedown", (event) => {
        preserveEditorSelection();
        event.preventDefault();
      });

      button.addEventListener("click", (event) => {
        event.preventDefault();
        handleTableContextAction(button.dataset.tableAction);
      });
    });

    document.addEventListener("pointerdown", (event) => {
      if (event.target.closest?.("#tableContextToolbar")) return;
      if (event.target.closest?.("#imageContextToolbar")) return;
      if (event.target.closest?.("#videoContextToolbar")) return;
      if (event.target.closest?.("#fileContextToolbar")) return;
      hideTableContextMenu();
      hideMediaContextMenus();
    });

    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        hideTableContextMenu();
        hideMediaContextMenus();
      }
    });

    window.addEventListener("resize", () => {
      hideTableContextMenu();
      hideMediaContextMenus();
    });
    window.addEventListener("scroll", () => {
      hideTableContextMenu();
      hideMediaContextMenus();
    }, true);

    editor.addEventListener("contextmenu", (event) => {
      const cell = getNearestTableCell(event.target);
      if (cell) {
        hideMediaContextMenus();
        preserveEditorSelection();
        const preservedCells = selectedTableCells.slice();
        refreshTableSelectionState();
        if (!selectedTableCells.length && preservedCells.length && preservedCells.includes(cell)) {
          selectedTableCells = preservedCells;
          syncSelectedTableCellHighlights();
        }
        setActiveTableCell(cell);
        syncContextToolbars();
        event.preventDefault();
        showTableContextMenu(event.clientX, event.clientY, cell.getBoundingClientRect());
        return;
      }

      const videoBlock = getNearestVideoEmbed(event.target);
      if (videoBlock) {
        hideTableContextMenu();
        preserveEditorSelection();
        setActiveFileBlock(null);
        setActiveImageBlock(null);
        setActiveVideoBlock(videoBlock);
        event.preventDefault();
        showVideoContextMenu(event.clientX, event.clientY, videoBlock.getBoundingClientRect());
        syncContextToolbars();
        return;
      }

      const attachmentBlock = event.target.closest?.(".attachment-card");
      if (attachmentBlock && editor.contains(attachmentBlock)) {
        hideTableContextMenu();
        preserveEditorSelection();
        setActiveImageBlock(null);
        setActiveVideoBlock(null);
        setActiveFileBlock(attachmentBlock);
        event.preventDefault();
        showFileContextMenu(event.clientX, event.clientY, attachmentBlock.getBoundingClientRect());
        syncContextToolbars();
        return;
      }

      const imageBlock = getNearestImageBlock(event.target);
      if (imageBlock) {
        hideTableContextMenu();
        preserveEditorSelection();
        setActiveFileBlock(null);
        setActiveVideoBlock(null);
        setActiveImageBlock(imageBlock);
        event.preventDefault();
        showImageContextMenu(event.clientX, event.clientY, imageBlock.getBoundingClientRect());
        syncContextToolbars();
        return;
      }

      hideTableContextMenu();
      hideMediaContextMenus();
    });

    document.querySelectorAll("[data-image-action]").forEach((button) => {
      button.addEventListener("mousedown", (event) => {
        preserveEditorSelection();
        event.preventDefault();
      });

      button.addEventListener("click", (event) => {
        event.preventDefault();
        handleImageContextAction(button.dataset.imageAction);
      });
    });

    document.querySelectorAll("[data-video-action]").forEach((button) => {
      button.addEventListener("mousedown", (event) => {
        preserveEditorSelection();
        event.preventDefault();
      });

      button.addEventListener("click", (event) => {
        event.preventDefault();
        handleVideoContextAction(button.dataset.videoAction);
      });
    });

    document.querySelectorAll("[data-file-action]").forEach((button) => {
      button.addEventListener("mousedown", (event) => {
        preserveEditorSelection();
        event.preventDefault();
      });

      button.addEventListener("click", (event) => {
        event.preventDefault();
        handleFileContextAction(button.dataset.fileAction);
      });
    });

    const tableToolbarControls = getTableToolbarControls();
    const alignTopButton = tableContextToolbar?.querySelector('[data-table-action="align-top"]');
    const alignMiddleButton = tableContextToolbar?.querySelector('[data-table-action="align-middle"]');
    const alignBottomButton = tableContextToolbar?.querySelector('[data-table-action="align-bottom"]');
    const boldButton = tableContextToolbar?.querySelector('[data-table-style-toggle="bold"]');
    const formatRow = boldButton?.closest(".table-context-toolbar__row");
    const alignRow = alignTopButton?.closest(".table-context-toolbar__row");
    const fontFamilyField = tableToolbarControls.fontFamily?.closest(".table-context-toolbar__field");
    const fontSizeField = tableToolbarControls.fontSize?.closest(".table-context-toolbar__field");
    const fontRow = fontFamilyField?.closest(".table-context-toolbar__row");
    const textColorField = tableToolbarControls.textColor?.closest(".table-context-toolbar__field");
    const backgroundField = tableToolbarControls.cellBackground?.closest(".table-context-toolbar__color-inline");
    const colorRow = textColorField?.closest(".table-context-toolbar__row");

    let strikeButton = tableContextToolbar?.querySelector('[data-table-style-toggle="strike"]');
    if (formatRow && !strikeButton) {
      strikeButton = document.createElement("button");
      strikeButton.type = "button";
      strikeButton.className = "ghost-button ghost-button--tiny";
      strikeButton.dataset.tableStyleToggle = "strike";
      strikeButton.setAttribute("aria-pressed", "false");
      strikeButton.title = t("toolbar.strike");
      strikeButton.innerHTML = '<span class="strike-icon">S</span>';
      formatRow.appendChild(strikeButton);
      tableToolbarControls.strike = strikeButton;
    }

    if (alignTopButton) alignTopButton.textContent = t("tableMenu.alignTop");
    if (alignMiddleButton) alignMiddleButton.textContent = t("tableMenu.alignMiddle");
    if (alignBottomButton) alignBottomButton.textContent = t("tableMenu.alignBottom");
    if (formatRow && alignRow && alignRow !== formatRow.nextElementSibling) {
      formatRow.insertAdjacentElement("afterend", alignRow);
    }

    if (alignTopButton) alignTopButton.textContent = t("tableMenu.alignTop");
    if (alignMiddleButton) alignMiddleButton.textContent = t("tableMenu.alignMiddle");
    if (alignBottomButton) alignBottomButton.textContent = t("tableMenu.alignBottom");
    if (fontRow) {
      fontRow.classList.add("table-context-toolbar__row--toolbar");
    }
    if (formatRow) {
      formatRow.classList.add("table-context-toolbar__row--toolbar", "table-context-toolbar__row--toolbar-actions");
    }
    if (alignRow) {
      alignRow.classList.remove("table-context-toolbar__row--toolbar", "table-context-toolbar__row--toolbar-actions");
      alignRow.classList.add("table-context-toolbar__row--three", "table-context-toolbar__row--align");
    }
    [fontFamilyField, fontSizeField].forEach((field) => {
      if (!field) return;
      field.classList.add("table-context-toolbar__field--compact");
      field.querySelector("span")?.classList.add("table-context-toolbar__visually-hidden");
    });
    if (fontFamilyField) {
      fontFamilyField.classList.add("select-wrap");
    }
    if (fontSizeField) {
      fontSizeField.classList.add("select-wrap", "select-wrap--small");
    }
    if (textColorField) {
      textColorField.classList.add("table-context-toolbar__field--color-button");
      textColorField.querySelector("span")?.classList.add("table-context-toolbar__visually-hidden");
      let textColorChip = textColorField.querySelector(".table-context-toolbar__text-color-chip");
      if (!textColorChip) {
        textColorChip = document.createElement("span");
        textColorChip.className = "color-chip color-chip--text table-context-toolbar__text-color-chip";
        textColorChip.textContent = "A";
        textColorField.insertBefore(textColorChip, tableToolbarControls.textColor || null);
      }
    }
    if (tableToolbarControls.textColor) {
      tableToolbarControls.textColor.classList.add("table-context-toolbar__mini-color", "table-context-toolbar__mini-color--stealth");
      textColorField?.querySelector(".table-context-toolbar__text-color-chip")?.style.setProperty("--chip-color", tableToolbarControls.textColor.value || "#232629");
    }
    if (backgroundField && fontRow && !backgroundField.closest(".table-context-toolbar__row--background")) {
      const backgroundRow = document.createElement("div");
      backgroundRow.className = "table-context-toolbar__row table-context-toolbar__row--toolbar table-context-toolbar__row--background";
      backgroundField.classList.add("table-context-toolbar__color-inline--top");
      backgroundRow.appendChild(backgroundField);
      fontRow.parentElement?.insertBefore(backgroundRow, fontRow);
    }
    if (textColorField && formatRow && textColorField.parentElement !== formatRow) {
      formatRow.appendChild(textColorField);
    }
    if (colorRow && !colorRow.children.length) {
      colorRow.remove();
    }
    if (alignTopButton) alignTopButton.textContent = t("tableMenu.alignTop");
    if (alignMiddleButton) alignMiddleButton.textContent = t("tableMenu.alignMiddle");
    if (alignBottomButton) alignBottomButton.textContent = t("tableMenu.alignBottom");
    [boldButton, tableToolbarControls.italic, tableToolbarControls.underline, strikeButton].forEach((button) => {
      if (!button) return;
      button.classList.remove("ghost-button", "ghost-button--tiny");
      button.classList.add("toolbar-button", "toolbar-button--icon", "table-context-toolbar__toolbar-button");
    });
    [alignTopButton, alignMiddleButton, alignBottomButton].forEach((button) => {
      if (!button) return;
      button.classList.remove("toolbar-button", "toolbar-button--icon", "table-context-toolbar__toolbar-button");
      button.classList.add("ghost-button", "ghost-button--tiny", "table-context-toolbar__text-action");
    });

    ["fontFamily", "fontSize", "textColor", "cellBackground"].forEach((controlName) => {
      const control = tableToolbarControls[controlName];
      if (!control) return;

      ["mousedown", "focus"].forEach((eventName) => {
        control.addEventListener(eventName, preserveEditorSelection);
      });
    });

    if (tableToolbarControls.fontFamily) {
      tableToolbarControls.fontFamily.addEventListener("change", () => {
        applyTableSelectionStyle("fontFamily", tableToolbarControls.fontFamily.value);
      });
    }

    if (tableToolbarControls.fontSize) {
      tableToolbarControls.fontSize.addEventListener("change", () => {
        applyTableSelectionStyle("fontSize", tableToolbarControls.fontSize.value);
      });
    }

    if (tableToolbarControls.textColor) {
      tableToolbarControls.textColor.addEventListener("input", () => {
        textColorField?.querySelector(".table-context-toolbar__text-color-chip")?.style.setProperty("--chip-color", tableToolbarControls.textColor.value || "#232629");
        applyTableSelectionStyle("color", tableToolbarControls.textColor.value);
      });
    }

    if (tableToolbarControls.cellBackground) {
      tableToolbarControls.cellBackground.addEventListener("input", () => {
        applyTableSelectionStyle("backgroundColor", tableToolbarControls.cellBackground.value);
      });
    }

    ["bold", "italic", "underline", "strike"].forEach((toggleName) => {
      const button = tableToolbarControls[toggleName];
      if (!button) return;

      button.addEventListener("mousedown", (event) => {
        preserveEditorSelection();
        event.preventDefault();
      });

      button.addEventListener("click", (event) => {
        event.preventDefault();
        toggleTableSelectionTextStyle(toggleName);
      });
    });
    
    document.querySelectorAll("[data-command]").forEach((button) => {
      button.addEventListener("mousedown", (event) => {
        preserveEditorSelection();
        event.preventDefault();
      });

      button.addEventListener("click", (event) => {
        event.preventDefault();
        const command = button.dataset.command;
        if (!editingTableCell && getTableStyleTargetCells().length) {
          if (command === "bold") {
            toggleTableSelectionTextStyle("bold");
            syncAll();
            return;
          }
          if (command === "italic") {
            toggleTableSelectionTextStyle("italic");
            syncAll();
            return;
          }
          if (command === "underline") {
            toggleTableSelectionTextStyle("underline");
            syncAll();
            return;
          }
          if (command === "strikeThrough") {
            toggleTableSelectionTextStyle("strike");
            syncAll();
            return;
          }
          if (["justifyLeft", "justifyCenter", "justifyRight"].includes(command)) {
            const alignValue = command === "justifyLeft" ? "left" : command === "justifyCenter" ? "center" : "right";
            applyTableCellInheritedStyle("textAlign", alignValue, getTableStyleTargetCells());
            syncAll();
            return;
          }
        }
        runCommand(command);
      });
    });
    
    document.querySelectorAll("[data-link-action]").forEach((button) => {
      button.addEventListener("mousedown", (event) => {
        preserveEditorSelection();
        event.preventDefault();
      });

      button.addEventListener("click", (event) => {
        event.preventDefault();
        if (button.dataset.linkAction === "unlink") {
          handleLinkRemove();
        }
      });
    });
    
    document.querySelectorAll("[data-color-trigger]").forEach((button) => {
      button.addEventListener("mousedown", (event) => {
        preserveEditorSelection();
        event.preventDefault();
      });

      button.addEventListener("click", (event) => {
        event.preventDefault();
        const colorType = button.dataset.colorTrigger;
    
        if (!colorPopover.hidden && activeColorPopover?.colorType === colorType) {
          closeColorPopover({ restoreFocus: true });
          return;
        }
    
        openColorPopover(button, colorType);
      });
    });
    
    if (colorPopoverCanvas) {
      colorPopoverCanvas.addEventListener("pointerdown", (event) => {
        if (!activeColorPopover) return;
        event.preventDefault();
        colorPopoverCanvas.setPointerCapture(event.pointerId);
        updateColorPopoverCanvasFromPointer(event);
      });
    
      colorPopoverCanvas.addEventListener("pointermove", (event) => {
        if (!activeColorPopover || !colorPopoverCanvas.hasPointerCapture(event.pointerId)) return;
        updateColorPopoverCanvasFromPointer(event);
      });
    
      ["pointerup", "pointercancel"].forEach((eventName) => {
        colorPopoverCanvas.addEventListener(eventName, (event) => {
          if (colorPopoverCanvas.hasPointerCapture(event.pointerId)) {
            colorPopoverCanvas.releasePointerCapture(event.pointerId);
          }
        });
      });
    
      colorPopoverCanvas.addEventListener("keydown", (event) => {
        if (!activeColorPopover) return;
    
        const nextState = {
          h: activeColorPopover.h,
          s: activeColorPopover.s,
          v: activeColorPopover.v,
        };
        const step = event.shiftKey ? 10 : 4;
    
        if (event.key === "ArrowLeft") nextState.s -= step;
        if (event.key === "ArrowRight") nextState.s += step;
        if (event.key === "ArrowUp") nextState.v += step;
        if (event.key === "ArrowDown") nextState.v -= step;
    
        if (nextState.s !== activeColorPopover.s || nextState.v !== activeColorPopover.v) {
          event.preventDefault();
          setColorPopoverStateFromHsv(nextState);
        }
      });
    }
    
    if (colorPopoverHue) {
      colorPopoverHue.addEventListener("pointerdown", (event) => {
        if (!activeColorPopover) return;
        event.preventDefault();
        colorPopoverHue.setPointerCapture(event.pointerId);
        updateColorPopoverHueFromPointer(event);
      });
    
      colorPopoverHue.addEventListener("pointermove", (event) => {
        if (!activeColorPopover || !colorPopoverHue.hasPointerCapture(event.pointerId)) return;
        updateColorPopoverHueFromPointer(event);
      });
    
      ["pointerup", "pointercancel"].forEach((eventName) => {
        colorPopoverHue.addEventListener(eventName, (event) => {
          if (colorPopoverHue.hasPointerCapture(event.pointerId)) {
            colorPopoverHue.releasePointerCapture(event.pointerId);
          }
        });
      });
    
      colorPopoverHue.addEventListener("keydown", (event) => {
        if (!activeColorPopover) return;
    
        let nextHue = activeColorPopover.h;
        const step = event.shiftKey ? 20 : 5;
    
        if (event.key === "ArrowUp" || event.key === "ArrowLeft") nextHue -= step;
        if (event.key === "ArrowDown" || event.key === "ArrowRight") nextHue += step;
        if (event.key === "Home") nextHue = 0;
        if (event.key === "End") nextHue = 360;
    
        if (nextHue !== activeColorPopover.h) {
          event.preventDefault();
          setColorPopoverStateFromHsv({
            h: nextHue,
            s: activeColorPopover.s,
            v: activeColorPopover.v,
          });
        }
      });
    }
    
    [colorPopoverHexInput, colorPopoverRgbInput].forEach((input) => {
      if (!input) return;
    
      input.addEventListener("input", () => {
        const normalizedColor = normalizeColorValue(input.value);
        setColorPopoverInvalidState(input, !normalizedColor && input.value.trim() !== "");
        if (normalizedColor) {
          syncColorPopoverFields(normalizedColor);
        }
      });
    
      input.addEventListener("blur", () => {
        if (!activeColorPopover) return;
    
        const normalizedColor = normalizeColorValue(input.value);
        if (!normalizedColor) {
          syncColorPopoverFields(activeColorPopover.value);
          return;
        }
    
        syncColorPopoverFields(normalizedColor);
      });
    
      input.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          applyColorPopover();
        }
      });
    });
    
    colorPopoverApplyButton?.addEventListener("click", applyColorPopover);
    colorPopoverClearButton?.addEventListener("click", clearColorPopoverBackground);
    colorPopoverCancelButton?.addEventListener("click", () => closeColorPopover({ restoreFocus: true }));
    
    if (textColorInput) {
      const normalizedTextColor = normalizeColorValue(textColorInput.value) || "#232629";
      textColorInput.value = normalizedTextColor;
      updateColorChip(textColorChip, normalizedTextColor);
    }
    
    if (highlightColorInput) {
      const normalizedHighlightColor = normalizeColorValue(highlightColorInput.value) || "#fff0bf";
      highlightColorInput.value = normalizedHighlightColor;
      updateColorChip(highlightColorChip, normalizedHighlightColor);
    }
    
    if (fontFamilySelect) {
      ["mousedown", "focus"].forEach((eventName) => {
        fontFamilySelect.addEventListener(eventName, preserveEditorSelection);
      });

      fontFamilySelect.addEventListener("change", () => {
        if (!editingTableCell && getTableStyleTargetCells().length) {
          applyTableSelectionStyle("fontFamily", fontFamilySelect.value);
          syncAll();
          return;
        }
        const font = getTypographyLookup().fontById[fontFamilySelect.value];
        if (!font) {
          return;
        }
        wrapSelectionWithFontFamilyClass(font.cssClass);
      });
    }
    
    if (fontSizeSelect) {
      ["mousedown", "focus"].forEach((eventName) => {
        fontSizeSelect.addEventListener(eventName, preserveEditorSelection);
      });

      fontSizeSelect.addEventListener("change", () => {
        if (!editingTableCell && getTableStyleTargetCells().length) {
          applyTableSelectionStyle("fontSize", fontSizeSelect.value);
          syncAll();
          return;
        }
        const size = getTypographyLookup().sizeById[fontSizeSelect.value];
        if (!size) {
          return;
        }
        wrapSelectionWithFontSizeClass(size.cssClass);
      });
    }
    
    const outlineList = document.querySelector("#outlineList");
    if (outlineList) {
      outlineList.addEventListener("click", (event) => {
        const target = event.target.closest("button[data-target-id]");
        if (!target) return;
    
        const node = editor.querySelector(`[data-block-id="${target.dataset.targetId}"]`);
        if (!node) return;
        node.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    }
    
    if (copyHtmlButton) {
      copyHtmlButton.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(getEditorMarkupForOutput());
          copyHtmlButton.textContent = t("toolbar.copied");
          window.setTimeout(() => {
            copyHtmlButton.textContent = t("toolbar.copy");
          }, 1200);
        } catch (error) {
          copyHtmlButton.textContent = t("toolbar.copyFailed");
          window.setTimeout(() => {
            copyHtmlButton.textContent = t("toolbar.copy");
          }, 1200);
        }
      });
    }
    
    if (cancelEditorButton) {
      cancelEditorButton.addEventListener("click", () => {
        emitEditorCancel();
      });
    }
    
    if (saveEditorButton) {
      saveEditorButton.addEventListener("click", () => {
        emitEditorSave();
      });
    }
    
    modalBackdrop.addEventListener("click", (event) => {
      if (event.target === modalBackdrop || event.target.closest("[data-modal-close]")) {
        closeModal();
      }
    });
    
    document.addEventListener("click", (event) => {
      if (!activeColorPopover || colorPopover.hidden) return;
      if (colorPopover.contains(event.target) || event.target.closest("[data-color-trigger]")) return;
      closeColorPopover();
    });

    document.addEventListener("click", (event) => {
      const tableControls = getTableToolbarControls();
      if (!tableControls.menu || tableControls.menu.hidden) return;
      if (tableContextToolbar.contains(event.target)) return;
      toggleTableMenu(true);
    });
    
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && activeColorPopover && !colorPopover.hidden) {
        closeColorPopover({ restoreFocus: true });
        return;
      }
    
      if (event.key === "Escape" && !modalBackdrop.hidden) {
        closeModal();
      }
    });
    
    window.addEventListener("message", (event) => {
      const data = event.data;
      if (!data || data.source !== EASY_EDITOR_MESSAGE_SOURCE) return;
      if (data.instanceId && data.instanceId !== easyEditorRuntimeConfig.instanceId) return;
    
      if (data.type === "configure") {
        applyEasyEditorRuntimeConfig(data.config || {});
        syncAll();
        return;
      }
    
      if (data.type !== "command") return;
    
      if (data.command === "save") {
        emitEditorSave({
          openPreview: data.payload?.openPreview ?? easyEditorRuntimeConfig.previewOnSave,
          batchId: data.payload?.batchId || "",
        });
        return;
      }

      if (data.command === "cancel") {
        emitEditorCancel({
          skipConfirm: Boolean(data.payload?.skipConfirm),
          batchId: data.payload?.batchId || "",
        });
        return;
      }
    
      if (data.command === "focus") {
        placeCaretAtEnd();
        return;
      }

      if (data.command === "get-payload") {
        emitEditorPayloadSnapshot();
        return;
      }

      if (data.command === "set-html") {
        setEditorHtmlContent(data.payload?.html || "");
        return;
      }

      if (data.command === "clear") {
        clearEditorContent();
        emitEditorPayloadSnapshot();
      }
    });
    
    window.addEventListener("resize", () => {
      if (activeColorPopover?.triggerButton) {
        positionColorPopover(activeColorPopover.triggerButton);
      }
      syncContextToolbars();
      notifyEasyEditorHostHeight();
    });
    
    document.addEventListener("selectionchange", () => {
      if (hasManualTableSelection && Date.now() < suppressTableSelectionSyncUntil) {
        syncSelectedTableCellHighlights();
        syncContextToolbars();
        return;
      }
      hideMediaContextMenus();
      saveSelection();
      refreshTableSelectionState();
      const selectionTableCell = getNearestTableCell();
      if (selectionTableCell || editingTableCell) {
        setActiveTableCell(selectionTableCell || editingTableCell);
      }
      syncSelectionStatus();
      syncFontSizeControl();
      syncToolbarState();
    });
    
    editor.addEventListener("focus", () => {
      ensureEditableSurface();
      if (suppressEditorAutoCaret) {
        suppressEditorAutoCaret = false;
        return;
      }
      if (!getEditorSelection()?.rangeCount) {
        placeCaretAtEnd();
      }
    });
    
    editor.addEventListener(
      "beforeinput",
      (event) => {
        handleQuoteDeletionBeforeInput(event);
        if (event.defaultPrevented) return;
        handleMediaDeletionBeforeInput(event);
        if (event.defaultPrevented) return;
        preventStrayInsertIntoMediaShells(event);
      },
      true,
    );
    editor.addEventListener("input", syncAll);
    editor.addEventListener("click", (event) => {
      if (ignoreNextTableClickAfterDrag) {
        ignoreNextTableClickAfterDrag = false;
        syncSelectedTableCellHighlights();
        syncContextToolbars();
        return;
      }
      const clickedTableCell = getNearestTableCell(event.target);
      if (clickedTableCell) {
        if (hasManualTableSelection) {
          clearManualTableSelection();
        }
      setActiveTableCell(clickedTableCell);
      setActiveImageBlock(null);
      setActiveVideoBlock(null);
      setActiveFileBlock(null);
      syncContextToolbars();
      return;
    }
      moveCaretToEditorEndIfBackgroundClick(event);
      setEditingTableCell(null);
      clearManualTableSelection();
      refreshTableSelectionState();
      setActiveTableCell(null);
      hideMediaContextMenus();
      syncContextToolbars();
    });
    editor.addEventListener("dblclick", (event) => {
      const clickedTableCell = getNearestTableCell(event.target);
      if (!clickedTableCell) return;
      event.preventDefault();
      event.stopPropagation();
      clearManualTableSelection();
      setEditingTableCell(clickedTableCell, { focus: true });
      syncContextToolbars();
    });
    editor.addEventListener("keyup", () => {
      saveSelection();
      refreshTableSelectionState();
      const selectionTableCell = getNearestTableCell();
      if (selectionTableCell || editingTableCell) {
        setActiveTableCell(selectionTableCell || editingTableCell);
      }
      hideMediaContextMenus();
      syncContextToolbars();
    });
    editor.addEventListener("keydown", (event) => {
      if (tryEscapeFromMediaBlockWithArrows(event)) {
        return;
      }
      if (tryNudgeCaretFromStartOfParagraphPastPrecedingChrome(event)) {
        return;
      }
      if (tryDeleteAdjacentTopLevelMediaBlock(event)) {
        return;
      }
      if (tryDeleteQuoteBlockWithKeyboard(event)) {
        return;
      }
      if (tryNudgeCaretAcrossTopLevelBlockGap(event)) {
        return;
      }
      if (event.key === "Escape" && editingTableCell) {
        event.preventDefault();
        setEditingTableCell(null);
        editor.focus();
        syncContextToolbars();
      }
    });
    editor.addEventListener("mouseup", (event) => {
      if (finishTableCellDragSelection(event)) {
        return;
      }
      saveSelection();
      refreshTableSelectionState();
      const selectionTableCell = getNearestTableCell();
      if (selectionTableCell || editingTableCell) {
        setActiveTableCell(selectionTableCell || editingTableCell);
      }
      hideMediaContextMenus();
      syncContextToolbars();
    });
    editor.addEventListener("mousemove", updateTableResizeCursor);
    editor.addEventListener("mousedown", (event) => {
      if (event.button !== 0) return;
      const clickedTableCell = getNearestTableCell(event.target);
      if (!clickedTableCell) return;
      ignoreNextTableClickAfterDrag = false;
      if (editingTableCell && clickedTableCell === editingTableCell) {
        suppressEditorAutoCaret = false;
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      suppressEditorAutoCaret = true;
      setEditingTableCell(null);
      tableTextSelectionState = null;
      setActiveTableCell(clickedTableCell);
      beginTableCellDragSelection(event, clickedTableCell);
      setActiveImageBlock(null);
      setActiveVideoBlock(null);
      setActiveFileBlock(null);
      syncContextToolbars();
    });
    editor.addEventListener("pointerdown", (event) => {
      if (startTableResize(event)) {
        return;
      }
      const clickedTableCell = getNearestTableCell(event.target);
      if (event.button === 0 && !clickedTableCell) {
        suppressEditorAutoCaret = false;
        tableCellDragState = null;
        tableTextSelectionState = null;
        setEditingTableCell(null);
        clearManualTableSelection();
      }
      if (event.button === 2 && clickedTableCell) {
        event.preventDefault();
        if (!(selectedTableCells.length && selectedTableCells.includes(clickedTableCell))) {
          refreshTableSelectionState();
        }
        setActiveTableCell(clickedTableCell);
        hideMediaContextMenus();
        syncContextToolbars();
        return;
      }
      refreshTableSelectionState();
      setActiveTableCell(clickedTableCell);
      hideMediaContextMenus();
      syncContextToolbars();
    });
    const releaseEditorPointerCapture = (pointerId) => {
      if (pointerId == null || !editor.hasPointerCapture?.(pointerId)) return;
      try {
        editor.releasePointerCapture(pointerId);
      } catch (error) {
        // Ignore stale capture release attempts.
      }
    };
    editor.addEventListener("pointermove", (event) => {
      updateTableCellDragSelection(event);
      continueTableResize(event);
    });
    editor.addEventListener("pointerup", (event) => {
      const handledTableDrag = finishTableCellDragSelection(event);
      stopTableResize(event);
      if (handledTableDrag) {
        event.preventDefault();
      }
      releaseEditorPointerCapture(event.pointerId);
    });
    document.addEventListener("pointermove", (event) => {
      if (!tableCellDragState) return;
      updateTableCellDragSelection(event);
    });
    document.addEventListener("pointerup", (event) => {
      const handledTableDrag = finishTableCellDragSelection(event);
      if (handledTableDrag) {
        event.preventDefault();
      }
      releaseEditorPointerCapture(event.pointerId);
    });
    document.addEventListener("mousemove", (event) => {
      if (!tableCellDragState || tableResizeState) return;
      updateTableCellDragSelection(event);
    });
    document.addEventListener("mouseup", (event) => {
      const handledTableDrag = finishTableCellDragSelection(event);
      if (handledTableDrag) {
        event.preventDefault();
      }
    });
    editor.addEventListener("pointercancel", (event) => {
      stopTableResize(event);
      finishTableCellDragSelection(event);
      releaseEditorPointerCapture(event.pointerId);
    });
    editor.addEventListener("mouseleave", () => {
      if (!tableResizeState) {
        editor.style.cursor = "";
      }
    });
    
    editor.addEventListener("paste", (event) => {
      event.preventDefault();
      const text = extractPlainTextFromClipboard(event.clipboardData);
      if (!text) return;
      insertHtmlAtSelection(escapeHtml(text).replace(/\n/g, "<br>"));
      syncAll();
    });

    function getTableFontFamilyOptionsMarkup() {
      const options = fontFamilySelect
        ? Array.from(fontFamilySelect.options).map((option) => ({
          value: option.value,
          label: option.textContent || option.value,
        }))
        : [
          { value: "Malgun Gothic", label: "Malgun Gothic" },
          { value: "Nanum Gothic", label: "Nanum Gothic" },
          { value: "Apple SD Gothic Neo", label: "Apple SD Gothic Neo" },
          { value: "Noto Sans KR", label: "Noto Sans KR" },
          { value: "serif", label: "Serif" },
          { value: "monospace", label: "Monospace" },
        ];

      return options
        .map((option) => `<option value="${escapeHtml(option.value)}">${escapeHtml(option.label)}</option>`)
        .join("");
    }

    function getTableFontSizeOptionsMarkup() {
      const options = fontSizeSelect
        ? Array.from(fontSizeSelect.options)
          .filter((option) => !option.dataset.dynamicFontSize)
          .map((option) => ({
            value: option.value,
            label: option.textContent || option.value,
          }))
        : [
          { value: "12", label: "12" },
          { value: "14", label: "14" },
          { value: "16", label: "16 (Default)" },
          { value: "18", label: "18" },
          { value: "24", label: "24" },
          { value: "32", label: "32" },
        ];

      return options
        .map((option) => `<option value="${escapeHtml(option.value)}">${escapeHtml(option.label)}</option>`)
        .join("");
    }

    function getTableToolbarControls() {
      if (!tableContextToolbar) return {};
      return {
        cellBackground: tableContextToolbar.querySelector('[data-table-style="cell-background"]'),
        clearCellBackground: tableContextToolbar.querySelector('[data-table-action="clear-cell-background"]'),
      };
    }

    function getTableStyleTargetCells() {
      return Array.from(new Set(getTableTargetCells().filter(Boolean)));
    }

    function unwrapMatchingDescendants(root, selector) {
      if (!(root instanceof Element)) return;
      Array.from(root.querySelectorAll(selector))
        .reverse()
        .forEach((element) => unwrapElement(element));
    }

    function applyTableCellInheritedStyle(styleProperty, styleValue, cells = getTableStyleTargetCells()) {
      const targetCells = Array.from(new Set((cells || []).filter(Boolean)));
      if (!targetCells.length) return false;

      targetCells.forEach((cell) => {
        const applyToCellDirectly = styleProperty === "textAlign" || styleProperty === "verticalAlign";
        const targetElement = applyToCellDirectly
          ? cell
          : getTableCellTextStyleLayer(cell, { create: true });

        cell.classList.remove("is-cell-style-driven");
        removeInlineStyleValue(cell, styleProperty);

        if (styleValue === null || styleValue === undefined || styleValue === "") {
          removeInlineStyleValue(targetElement, styleProperty);
        } else {
          setInlineStyleValue(targetElement, styleProperty, styleValue);
        }
      });

      syncAll();
      return true;
    }

    function applyTableSelectionStyle(styleProperty, rawValue) {
      const targetCells = getTableStyleTargetCells();
      if (!targetCells.length) return false;

      if (styleProperty === "fontFamily") {
        const value = String(rawValue || "").trim();
        if (!value) {
          return false;
        }
        const stack = resolveFontStackById(value);
        return applyTableCellInheritedStyle("fontFamily", stack, targetCells);
      }

      if (styleProperty === "fontSize") {
        const value = `${clampNumber(resolveFontSizePixelsById(rawValue), 12, 48)}px`;
        return applyTableCellInheritedStyle("fontSize", value, targetCells);
      }

      if (styleProperty === "color") {
        const value = normalizeColorOrEmpty(rawValue);
        if (!value) return false;
        return applyTableCellInheritedStyle("color", value, targetCells);
      }

      if (styleProperty === "backgroundColor") {
        const value = normalizeColorOrEmpty(rawValue);
        if (!value) return false;
        return applyTableCellBackground(value, targetCells);
      }

      return false;
    }

    function isTableCellToggleStyleActive(toggleName, cells = getTableStyleTargetCells()) {
      const targetCells = Array.from(new Set((cells || []).filter(Boolean)));
      if (!targetCells.length) return false;

      return targetCells.every((cell) => {
        const computed = window.getComputedStyle(getTableCellTypographySource(cell));
        if (toggleName === "bold") {
          const weight = computed.fontWeight;
          return weight === "bold" || Number.parseInt(weight, 10) >= 600;
        }
        if (toggleName === "italic") {
          return computed.fontStyle === "italic";
        }
        if (toggleName === "underline") {
          return (computed.textDecorationLine || computed.textDecoration || "").includes("underline");
        }
        if (toggleName === "strike") {
          return (computed.textDecorationLine || computed.textDecoration || "").includes("line-through");
        }
        return false;
      });
    }

    function toggleTableSelectionTextStyle(toggleName) {
      const targetCells = getTableStyleTargetCells();
      if (!targetCells.length) return false;

      if (toggleName === "bold") {
        return applyTableCellInheritedStyle("fontWeight", isTableCellToggleStyleActive("bold", targetCells) ? "400" : "700", targetCells);
      }
      if (toggleName === "italic") {
        return applyTableCellInheritedStyle("fontStyle", isTableCellToggleStyleActive("italic", targetCells) ? "normal" : "italic", targetCells);
      }
      if (toggleName === "underline") {
        return applyTableCellInheritedStyle("textDecoration", isTableCellToggleStyleActive("underline", targetCells) ? "none" : "underline", targetCells);
      }
      if (toggleName === "strike") {
        return applyTableCellInheritedStyle("textDecoration", isTableCellToggleStyleActive("strike", targetCells) ? "none" : "line-through", targetCells);
      }

      return false;
    }

    function syncSelectControlValue(select, value, dynamicLabel = value) {
      if (!select) return;
      const existingDynamic = select.querySelector("[data-dynamic-option]");
      existingDynamic?.remove();

      const optionValue = String(value || "");
      const existing = Array.from(select.options).find((option) => option.value === optionValue);
      if (existing) {
        select.value = optionValue;
        return;
      }

      if (!optionValue) {
        if (select.options.length) {
          select.selectedIndex = 0;
        }
        return;
      }

      const option = document.createElement("option");
      option.value = optionValue;
      option.textContent = String(dynamicLabel || optionValue);
      option.dataset.dynamicOption = "true";
      option.selected = true;
      select.appendChild(option);
    }

    function resolveTableFontFamilyValue(rawValue, select) {
      if (!select) {
        return "";
      }

      const normalizedValue = String(rawValue || "").replace(/["']/g, "").toLowerCase();
      const fonts = getResolvedTypographyFonts();
      const stackMatch = fonts.find((font) => {
        const head = font.stack.split(",")[0].replace(/["']/g, "").trim().toLowerCase();
        return head && normalizedValue.includes(head);
      });
      if (stackMatch) {
        return stackMatch.id;
      }

      const match = Array.from(select.options).find((option) =>
        normalizedValue.includes(String(option.value).toLowerCase()),
      );
      return match?.value || select.options[0]?.value || "";
    }

    function syncTableStyleControls() {
      const controls = getTableToolbarControls();
      const targetCells = getTableStyleTargetCells();
      const sampleCell = targetCells[0] || activeTableCell || null;
      const disabled = !sampleCell;
      const computed = sampleCell ? window.getComputedStyle(sampleCell) : null;

      if (controls.fontFamily) {
        controls.fontFamily.disabled = disabled;
        if (sampleCell && computed) {
          controls.fontFamily.value = resolveTableFontFamilyValue(sampleCell.style.fontFamily || computed.fontFamily, controls.fontFamily);
        }
      }

      if (controls.fontSize) {
        controls.fontSize.disabled = disabled;
        if (sampleCell && computed) {
          const fontSizeValue = String(Number.parseInt(sampleCell.style.fontSize || computed.fontSize, 10) || 16);
          syncSelectControlValue(controls.fontSize, fontSizeValue, `${fontSizeValue}px`);
        }
      }

      if (controls.textColor) {
        controls.textColor.disabled = disabled;
        controls.textColor.value = sampleCell
          ? (normalizeColorOrEmpty(sampleCell.style.color || computed?.color) || "#232629")
          : "#232629";
      }

      if (controls.cellBackground) {
        controls.cellBackground.disabled = disabled;
        controls.cellBackground.value = sampleCell
          ? (normalizeColorOrEmpty(sampleCell.style.backgroundColor) || "#ffffff")
          : "#ffffff";
      }

      if (controls.clearCellBackground) {
        controls.clearCellBackground.disabled = disabled;
      }

      ["bold", "italic", "underline"].forEach((toggleName) => {
        const button = controls[toggleName];
        if (!button) return;
        const isActive = !disabled && isTableCellToggleStyleActive(toggleName, targetCells);
        button.disabled = disabled;
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-pressed", isActive ? "true" : "false");
      });
    }

    function updateTableActionState() {
      if (!tableContextToolbar) return;

      const targetCells = getTableStyleTargetCells();
      const primaryCell = activeTableCell || targetCells[0] || null;
      const table = primaryCell?.closest?.("table") || null;
      const rowCount = table?.querySelectorAll("tr").length || 0;
      const columnCount = ensureTableColGroup(table)?.children.length || 0;
      const mergeState = getMergeSelectionState(targetCells);
      const multiSelection = targetCells.length > 1;
      const splitTargetCell = multiSelection ? null : (targetCells[0] || primaryCell);
      const hasSplit = Boolean(
        splitTargetCell
        && (
          Math.max(1, parseInteger(splitTargetCell.getAttribute("colspan"), 1)) > 1
          || Math.max(1, parseInteger(splitTargetCell.getAttribute("rowspan"), 1)) > 1
        )
      );

      tableContextToolbar.querySelectorAll("[data-table-action]").forEach((button) => {
        const action = button.dataset.tableAction;
        let disabled = !primaryCell;

        if (action === "merge") disabled = !mergeState.mergeable;
        if (action === "split") disabled = !hasSplit;
        if (action === "add-row-above" || action === "add-row-below" || action === "add-col-left" || action === "add-col-right") {
          disabled = !primaryCell || multiSelection;
        }
        if (action === "remove-row") disabled = !primaryCell || rowCount <= 1 || multiSelection;
        if (action === "remove-col") disabled = !primaryCell || columnCount <= 1 || multiSelection;
        if (action === "clear-cell-background") disabled = !primaryCell;
        if (action === "align-top" || action === "align-middle" || action === "align-bottom") {
          disabled = !primaryCell;
        }

        button.disabled = disabled;
      });
    }

    

    function handleTableContextAction(action) {
      if (!action) return;

      const actionMap = {
        "add-row-above": () => addTableRowBefore(),
        "add-row-below": () => addTableRowAfter(),
        "add-col-left": () => addTableColumnBefore(),
        "add-col-right": () => addTableColumnAfter(),
        "remove-row": () => removeTableRow(),
        "remove-col": () => removeTableColumn(),
        "clear-cell-background": () => clearTableCellBackground(),
        merge: () => mergeSelectedTableCells(),
        split: () => splitTableCell(),
        "align-top": () => applyTableVerticalAlign("top"),
        "align-middle": () => applyTableVerticalAlign("middle"),
        "align-bottom": () => applyTableVerticalAlign("bottom"),
      };

      actionMap[action]?.();
      syncTableStyleControls();
    }

    function beginTableTextCrossSelection(event, cell) {
      if (event?.button !== 0 || !cell) return;
      tableTextSelectionState = {
        pointerId: event.pointerId,
        startCell: cell,
        currentCell: cell,
        visitedCells: [cell],
        hasCrossedCells: false,
      };
    }

    function updateTableTextCrossSelection(event) {
      if (!tableTextSelectionState || tableResizeState) return false;
      if (event.pointerId != null && tableTextSelectionState.pointerId != null && event.pointerId !== tableTextSelectionState.pointerId) {
        return false;
      }
      if ((event.buttons & 1) !== 1) return false;

      const hoveredCell = getTableCellFromPointerEvent(event);
      if (!hoveredCell || hoveredCell.closest("table") !== tableTextSelectionState.startCell.closest("table")) {
        return false;
      }

      tableTextSelectionState.currentCell = hoveredCell;
      if (hoveredCell === tableTextSelectionState.startCell) {
        return false;
      }

      tableTextSelectionState.hasCrossedCells = true;
      const nextSelectedCells = computeTableCellsBetween(tableTextSelectionState.startCell, hoveredCell);
      hasManualTableSelection = nextSelectedCells.length > 1;
      selectedTableCells = hasManualTableSelection ? nextSelectedCells : [];

      const selection = getEditorSelection();
      selection?.removeAllRanges();
      savedRange = null;
      setActiveTableCell(hoveredCell);
      syncContextToolbars();
      event.preventDefault();
      return true;
    }

    function finishTableTextCrossSelection(event) {
      if (!tableTextSelectionState) return false;

      if (tableTextSelectionState.hasCrossedCells) {
        const endCell = (event ? getTableCellFromPointerEvent(event) : null) || tableTextSelectionState.currentCell || tableTextSelectionState.startCell;
        const nextSelectedCells = endCell
          ? computeTableCellsBetween(tableTextSelectionState.startCell, endCell)
          : [];
        hasManualTableSelection = nextSelectedCells.length > 1;
        selectedTableCells = hasManualTableSelection ? nextSelectedCells : [];
        setActiveTableCell(endCell);
        syncContextToolbars();
      }

      const handled = tableTextSelectionState.hasCrossedCells;
      tableTextSelectionState = null;
      return handled;
    }

    function configureTableContextToolbar() {
      if (!tableContextToolbar) return;
      tableContextToolbar.innerHTML = `
        <div class="table-context-toolbar__menu-list">
		  <div class="table-context-toolbar__row table-context-toolbar__row--three">
			<button type="button" class="ghost-button ghost-button--tiny" data-table-action="align-top">${escapeHtml(t("tableMenu.alignTop"))}</button>
			<button type="button" class="ghost-button ghost-button--tiny" data-table-action="align-middle">${escapeHtml(t("tableMenu.alignMiddle"))}</button>
			<button type="button" class="ghost-button ghost-button--tiny" data-table-action="align-bottom">${escapeHtml(t("tableMenu.alignBottom"))}</button>
		  </div>

          <div class="table-context-toolbar__row table-context-toolbar__row--background">
            <div class="table-context-toolbar__color-inline">
              <span>${escapeHtml(t("tableMenu.background"))}</span>
              <input type="color" value="#ffffff" data-table-style="cell-background" aria-label="${escapeHtml(t("tableMenu.background"))}">
              <button type="button" class="ghost-button ghost-button--tiny" data-table-action="clear-cell-background">${escapeHtml(t("common.remove"))}</button>
            </div>
          </div>
          <div class="table-context-toolbar__row">
            <button type="button" class="ghost-button ghost-button--tiny" data-table-action="add-row-below"><span class="icon icon-col-add icon-ml" aria-hidden="true"></span> ${escapeHtml(t("tableMenu.addRow"))}</button>
            <button type="button" class="ghost-button ghost-button--tiny" data-table-action="remove-row"><span class="icon icon-col-del icon-ml" aria-hidden="true"></span> ${escapeHtml(t("tableMenu.removeRow"))}</button>
          </div>
          <div class="table-context-toolbar__row">
            <button type="button" class="ghost-button ghost-button--tiny" data-table-action="add-col-right"><span class="icon icon-row-add icon-ml" aria-hidden="true"></span> ${escapeHtml(t("tableMenu.addCol"))}</button>
            <button type="button" class="ghost-button ghost-button--tiny" data-table-action="remove-col"><span class="icon icon-row-del icon-ml" aria-hidden="true"></span> ${escapeHtml(t("tableMenu.removeCol"))}</button>
          </div>
          <div class="table-context-toolbar__row">
            <button type="button" class="ghost-button ghost-button--tiny" data-table-action="merge"><span class="icon icon-cell-merge icon-ml" aria-hidden="true"></span> ${escapeHtml(t("tableMenu.merge"))}</button>
            <button type="button" class="ghost-button ghost-button--tiny" data-table-action="split"><span class="icon icon-cell-division icon-ml" aria-hidden="true"></span> ${escapeHtml(t("tableMenu.split"))}</button>
          </div>

        </div>
      `;
    }

    if (!editor.innerHTML.trim() && editor.dataset.initialMode !== "empty") {
      editor.innerHTML = `
        <p>Start your story with easyEditor.</p>
      `;
    }
    
    applyEasyEditorRuntimeConfig();
    injectIcons();
    tableCellStyleButton?.remove();
    syncAll();
    requestEasyEditorConfiguration();
}

if (document.body?.classList?.contains("easy-editor-root-page")) {
  initializeEasyEditorRuntime(document, window);
}
