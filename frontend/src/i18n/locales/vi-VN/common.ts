export default {
  notifications: {
    pending: 'Chờ xử lý',
    history: 'Lịch sử thông báo',
    clearRead: 'Dọn thông báo đã đọc',
    clearReadConfirm: 'Dọn các thông báo đã đọc? Bản ghi lần chạy, hội thoại và mục đang chờ xử lý sẽ không bị xóa.',
    handle: 'Xử lý',
    review: 'Phê duyệt',
    unreadCount: '{count} chưa đọc',
    unread: 'Chưa đọc',
    newItems: 'Có thông báo mới, nhấn để làm mới',
    loadError: 'Không thể tải thông báo',
    awaitingApproval: 'Đang chờ bạn xác nhận thao tác',
    awaitingAuthorization: 'Đang chờ bạn hoàn tất ủy quyền',
    awaitingReply: 'Đang chờ bạn trả lời',
    title: 'Thông báo',
    markAllRead: 'Đánh dấu tất cả đã đọc',
    pendingInvitations: '{count} lời mời đang chờ xử lý',
    empty: 'Chưa có thông báo',
    kinds: {
      automation_succeeded: 'Tự động hóa đã hoàn tất',
      automation_failed: 'Tự động hóa thất bại',
      automation_awaiting_approval: 'Tự động hóa đang chờ phê duyệt',
      automation_paused: 'Tự động hóa đã tạm dừng'
    }
  },
  toolbox: {
    title: 'Hộp công cụ',
    description: 'Quản lý Skill, công cụ bên ngoài và kết nối trình duyệt mà Agent có thể dùng.',
    unavailable: 'Workspace hiện tại chưa có công cụ khả dụng.'
  },
  resourceSort: {
    title: 'Sắp xếp',
    updatedTime: 'Thời gian cập nhật',
    updatedTimeDescription: 'Tùy chọn mặc định.',
    createdTime: 'Thời gian tạo',
    createdTimeDescription: 'Xem nội dung được tạo mới nhất hoặc sớm nhất',
    name: 'Tên',
    nameDescription: 'Tìm nhanh nội dung khi đã biết rõ tên',
    recentlyUpdated: 'Cập nhật gần nhất',
    earliestUpdated: 'Cập nhật sớm nhất',
    recentlyCreated: 'Tạo gần nhất',
    earliestCreated: 'Tạo sớm nhất',
    nameAscending: 'A–Z',
    nameDescending: 'Z–A'
  },
  menu: {
    sessionInProgress: 'Hội thoại đang diễn ra',
    sessionUnread: 'Có phản hồi mới',
    knowledgeBase: 'Knowledge Base',
    agents: 'Agent',
    automations: 'Tự động hóa',
    artifacts: 'Artifact',
    organizations: 'Shared Space',
    newChat: 'Hội thoại mới',
    settings: 'Cài đặt hệ thống',
    logout: 'Đăng xuất',
    clearMessages: 'Xóa tin nhắn',
    clearMessagesSuccess: 'Đã xóa tin nhắn',
    clearMessagesFailed: 'Không thể xóa tin nhắn, vui lòng thử lại sau',
    renameSession: 'Đổi tên',
    renameSessionSuccess: 'Đã cập nhật tiêu đề',
    renameSessionFailed: 'Không thể cập nhật tiêu đề, vui lòng thử lại sau',
    batchManage: 'Quản lý hàng loạt',
    newSession: 'Hội thoại mới',
    pin: 'Ghim',
    unpin: 'Bỏ ghim',
    pinFailed: 'Không thể ghim, vui lòng thử lại sau',
    unpinFailed: 'Không thể bỏ ghim, vui lòng thử lại sau',
    search: 'Tìm kiếm',
    collapseSidebar: 'Thu gọn thanh bên',
    expandSidebar: 'Mở rộng thanh bên',
    logoutSuccess: 'Đăng xuất thành công',
    myChats: 'Hội thoại của tôi',
    apiChats: 'Phiên API',
    noSessions: 'Chưa có hội thoại nào'
  },
  assistantEntryGuide: {
    stepOf: 'Tính năng mới trong v0.9.0',
    skip: 'Đã hiểu',
    interactHint: 'Nhấn vào lối vào đang được làm nổi bật để mở thử Trợ lý.'
  },
  newUserGuide: {
    stepOf: '{current} / {total}',
    skip: 'Bỏ qua',
    prev: 'Quay lại',
    next: 'Tiếp',
    done: 'Xong',
    reopen: 'Hướng dẫn sử dụng',
    steps: {
      assistant: {
        title: 'Làm quen với Trợ lý WeKnora',
        desc: 'Có thể hỏi về phiên bản, tính năng và cấu hình của WeKnora; Trợ lý cũng có thể dựa vào trang hiện tại để thay bạn tạo Agent, thiết lập tác vụ định kỳ hoặc sắp xếp tri thức trong phạm vi quyền của bạn.'
      },
      welcome: {
        title: 'Chào mừng đến với WeKnora',
        desc: 'Vài bước ngắn giúp bạn làm quen với knowledge base, hội thoại và agent. Nhấp "Tiếp" để bắt đầu.'
      },
      knowledge: {
        title: 'Tạo knowledge base của bạn',
        desc: 'Mọi thứ bắt đầu từ đây: tải lên tài liệu, trang web hoặc FAQ và WeKnora sẽ tự động phân tích và lập chỉ mục. Nhấp vào đây để mở knowledge base.'
      },
      chat: {
        title: 'Bắt đầu hội thoại với AI',
        desc: 'Đặt câu hỏi dựa trên knowledge base của bạn và nhận câu trả lời chính xác kèm nguồn trích dẫn. Nhấp vào đây để bắt đầu hội thoại mới.'
      },
      agents: {
        title: 'Xây dựng agent chuyên biệt',
        desc: 'Kết hợp knowledge base, prompt và công cụ thành các agent tái sử dụng được, lưu giữ chuyên môn của bạn.'
      },
      settings: {
        title: 'Tài khoản & cài đặt',
        desc: 'Mở mục này để quản lý tài khoản, thành viên và cài đặt hệ thống. Bạn có thể mở lại hướng dẫn này từ nút trợ giúp cạnh tên của bạn ở đầu menu này.'
      },
      models: {
        title: 'Cấu hình model',
        desc: 'Bước quan trọng: thêm model hội thoại, Embedding và các model khác trong Quản lý model để knowledge base và hội thoại có thể hoạt động. Nhấp "Thêm model" để bắt đầu.'
      },
      done: {
        title: 'Bạn đã sẵn sàng',
        desc: 'Bạn đã nắm được những điều cơ bản — hãy bắt đầu xây dựng trợ lý tri thức của mình! Bạn có thể xem lại hướng dẫn này bất cứ lúc nào từ nút trợ giúp cạnh tên của bạn trong menu này.'
      }
    }
  },
  contextualGuide: {
    stepOf: '{current} / {total}',
    skip: 'Bỏ qua',
    prev: 'Quay lại',
    next: 'Tiếp',
    done: 'Đã hiểu',
    interactHint: 'Nhấp vào vùng được đánh dấu để tiếp tục',
    kbList: {
      steps: {
        create: {
          title: 'Tạo knowledge base đầu tiên',
          desc: 'Knowledge base chứa tài liệu và FAQ. Nhấp nút "Knowledge base mới" được đánh dấu bên dưới, chúng tôi sẽ hướng dẫn bạn điền biểu mẫu.'
        }
      }
    },
    tenantModels: {
      needChatModelFirst: 'Hãy thêm một model hội thoại (KnowledgeQA) trước khi tạo agent.',
      steps: {
        intro: {
          title: 'Cấu hình model trước',
          desc: 'Knowledge base dạng tài liệu cần ít nhất một model hội thoại (tóm tắt và hỏi đáp) và một Embedding model (tìm kiếm vector). Hãy thêm chúng trong cài đặt hệ thống.'
        },
        addModel: {
          title: 'Thêm model',
          desc: 'Nhấp "Thêm model" và cấu hình loại KnowledgeQA (hội thoại) và Embedding. Người dùng bản Lite có thể tải model cục bộ qua Ollama.'
        },
        done: {
          title: 'Sau đó tiếp tục',
          desc: 'Sau khi lưu model, đóng cài đặt và nhấp "Knowledge base mới". Trình hướng dẫn sẽ dẫn bạn qua các bước chọn loại, lập chỉ mục và gán model.'
        }
      },
      stepsAgent: {
        intro: {
          title: 'Cấu hình model hội thoại trước',
          desc: 'Tạo agent cần ít nhất một model KnowledgeQA. Hãy thêm trong cài đặt hệ thống (Embedding chỉ bắt buộc với knowledge base).'
        },
        addModel: {
          title: 'Thêm model hội thoại',
          desc: 'Nhấp "Thêm model" và cấu hình loại KnowledgeQA.'
        },
        done: {
          title: 'Sau đó tạo agent',
          desc: 'Sau khi lưu, đóng cài đặt và nhấp "Tạo agent". Trình hướng dẫn bao gồm chế độ, knowledge base và tùy chọn tải lên tệp đính kèm.'
        }
      }
    },
    kbCreate: {
      steps: {
        type: {
          title: 'Chọn loại',
          desc: 'Knowledge base tài liệu dành cho PDF, tệp Word và các tệp tải lên tương tự. Knowledge base FAQ dành cho các cặp câu hỏi–câu trả lời. Không thể đổi loại sau khi tạo.'
        },
        name: {
          title: 'Nhập tên',
          desc: 'Chọn một tên rõ ràng như "Hướng dẫn sản phẩm" hoặc "FAQ hỗ trợ". Mô tả là tùy chọn.'
        },
        indexing: {
          title: 'Khả năng lập chỉ mục',
          desc: 'Tìm kiếm vector và tìm kiếm từ khóa được bật mặc định. Bạn cũng có thể bật lập chỉ mục Wiki hoặc Knowledge Graph. Cần giữ ít nhất một chế độ tìm kiếm được bật.'
        },
        navModels: {
          title: 'Thiết lập model (bắt buộc)',
          desc: 'Mọi knowledge base đều cần một model hội thoại; truy xuất còn cần thêm một Embedding model. Mở "Cấu hình model" ở bên trái.'
        },
        llm: {
          title: 'Model hội thoại / tóm tắt',
          desc: 'Dùng để tóm tắt và trả lời. Nếu danh sách trống, hãy dùng menu thả xuống để mở cài đặt và thêm model.'
        },
        embedding: {
          title: 'Embedding model',
          desc: 'Chuyển văn bản thành vector cho tìm kiếm ngữ nghĩa. Hoạt động cùng lập chỉ mục vector/từ khóa ở trên.'
        },
        parser: {
          title: 'Parser (tùy chọn)',
          desc: 'Cách phân tích tệp PDF và Office. Mặc định phù hợp với hầu hết trường hợp; hãy điều chỉnh nếu bạn cần OCR hoặc bố cục đặc biệt.'
        },
        chunking: {
          title: 'Chia chunk (tùy chọn)',
          desc: 'Cách chia tài liệu để truy xuất. Kích thước chunk mặc định đã được tối ưu cho RAG và hiếm khi cần thay đổi.'
        },
        storage: {
          title: 'Lưu trữ (tùy chọn)',
          desc: 'Nơi lưu tệp gốc (cục bộ hoặc object storage). Mặc định của Workspace thường là phù hợp.'
        },
        navMultimodal: {
          title: 'Đa phương thức / hình ảnh (tùy chọn)',
          desc: 'Bật mục này nếu tài liệu chứa biểu đồ, bản scan hoặc nhiều hình ảnh cần khả năng hiểu hình ảnh.'
        },
        multimodalToggle: {
          title: 'Bật phân tích đa phương thức',
          desc: 'Khi bật, các tệp tải lên có hình ảnh sẽ được xử lý bằng model thị giác-ngôn ngữ (VLM) để truy xuất tốt hơn.'
        },
        multimodalVllm: {
          title: 'Chọn VLM model',
          desc: 'Đa phương thức cần một VLM. Hãy thêm trong cài đặt hệ thống nếu danh sách trống.'
        },
        faq: {
          title: 'Lập chỉ mục FAQ',
          desc: 'Chọn cách lập chỉ mục các cặp hỏi đáp. Bạn có thể thêm mục FAQ sau khi tạo.'
        },
        submit: {
          title: 'Tạo knowledge base',
          desc: 'Nhấp Đã hiểu để kết thúc hướng dẫn mà không tạo knowledge base. Khi sẵn sàng, hãy nhập tên, xác nhận loại và model, rồi nhấp Tạo.'
        }
      }
    },
    agentList: {
      steps: {
        create: {
          title: 'Tạo agent của bạn',
          desc: 'Agent kết hợp model, knowledge base, công cụ và prompt thành các trợ lý tái sử dụng được. Nhấp nút "Tạo agent" được đánh dấu.'
        }
      }
    },
    agentCreate: {
      steps: {
        mode: {
          title: 'Chọn chế độ chạy',
          desc: '"Hỏi đáp nhanh" cho hỏi đáp đơn giản; "Suy luận thông minh" dùng công cụ và suy nghĩ nhiều bước cho tác vụ phức tạp.'
        },
        agentType: {
          title: 'Chọn loại agent',
          desc: 'Các mẫu dựng sẵn sẽ điền System Prompt, công cụ đề xuất và phạm vi tri thức (ví dụ: xây dựng Wiki, phân tích dữ liệu). Chuyển đổi theo tình huống — tên và mô tả sẽ cập nhật tương ứng.'
        },
        name: {
          title: 'Tên và mô tả',
          desc: 'Chọn một tên dễ nhận biết. Chế độ suy luận thông minh có thể điền sẵn tên mặc định để bạn chỉnh sửa.'
        },
        navModel: {
          title: 'Gán model hội thoại',
          desc: 'Mọi agent đều cần một model KnowledgeQA làm công cụ suy luận.'
        },
        model: {
          title: 'Chọn model',
          desc: 'Chọn từ các model hội thoại đã cấu hình, hoặc thêm model trong cài đặt hệ thống trước.'
        },
        navKnowledge: {
          title: 'Liên kết knowledge base',
          desc: 'Kiểm soát những tri thức mà agent có thể truy xuất. Mặc định là tất cả knowledge base.'
        },
        knowledge: {
          title: 'Phạm vi tri thức',
          desc: '"Tất cả" cho trợ lý đa năng; "Đã chọn" cho một lĩnh vực cụ thể; "Không" chỉ dựa vào model hoặc tìm kiếm web.'
        },
        navWebsearch: {
          title: 'Tìm kiếm web (tùy chọn)',
          desc: 'Cho phép agent gọi tìm kiếm bên ngoài để lấy thông tin mới nhất.'
        },
        navMultimodal: {
          title: 'Tải lên tệp đính kèm (tùy chọn)',
          desc: 'Cho phép người dùng gửi hình ảnh, tài liệu và âm thanh trong hội thoại; khả năng hiểu hình ảnh cần có VLM trong cài đặt hệ thống.'
        },
        multimodal: {
          title: 'Bật tải lên tệp đính kèm',
          desc: 'Cấu hình tải lên hình ảnh, âm thanh và quy tắc phân tích tệp đính kèm; chọn VLM bên dưới khi bật tải lên hình ảnh.'
        },
        navTools: {
          title: 'Công cụ & MCP (tùy chọn)',
          desc: 'Ở chế độ suy luận thông minh, bật công cụ tích hợp sẵn và dịch vụ MCP cho tìm kiếm, code và nhiều hơn nữa.'
        },
        submit: {
          title: 'Lưu agent',
          desc: 'Nhấp nút xác nhận được đánh dấu để hoàn tất. Sau đó bạn có thể chọn agent này trong hội thoại.'
        }
      }
    },
    kbDetail: {
      steps: {
        intro: {
          title: 'Knowledge base này đang trống',
          desc: 'Thêm mục đầu tiên để bạn có thể tìm kiếm và trò chuyện dựa trên nó. Bạn cũng có thể kéo thả các loại tệp được hỗ trợ.'
        },
        upload: {
          title: 'Thêm tài liệu',
          desc: 'Dùng menu này để tải lên tệp hoặc thư mục, nhập từ URL hoặc tạo nội dung trực tuyến.'
        },
        done: {
          title: 'Sẵn sàng sau khi phân tích',
          desc: 'Khi tài liệu đã được lập chỉ mục, hãy nhắc đến knowledge base này trong hội thoại bằng {\'@\'} để nhận câu trả lời kèm trích dẫn.'
        }
      }
    },
    chat: {
      steps: {
        kb: {
          title: 'Chọn phạm vi tri thức',
          desc: 'Nhấp {\'@\'} để chọn một hoặc nhiều knowledge base hoặc tệp. Câu trả lời chỉ dùng phần đã chọn; nếu không chọn, cài đặt của agent hiện tại sẽ được áp dụng.'
        },
        input: {
          title: 'Nhập câu hỏi của bạn',
          desc: 'Mô tả điều bạn muốn biết, hoặc nhấp một câu hỏi gợi ý ở trên để bắt đầu nhanh.'
        },
        send: {
          title: 'Gửi để bắt đầu trò chuyện',
          desc: 'Gửi tin nhắn sẽ tạo một phiên mới. AI trả lời dựa trên knowledge base của bạn và hiển thị các đoạn trích dẫn.'
        },
        done: {
          title: 'Bạn đã sẵn sàng khám phá',
          desc: 'Hãy thử một câu hỏi liên quan đến tài liệu đã tải lên và xem câu trả lời có căn cứ kèm tham chiếu.'
        }
      }
    }
  },
  batchManage: {
    selectAll: 'Chọn tất cả',
    cancel: 'Hủy',
    delete: 'Xóa hội thoại',
    deleteConfirmTitle: 'Xóa hội thoại',
    deleteConfirmBody: 'Bạn có chắc chắn muốn xóa {count} hội thoại đã chọn? Thao tác này không thể hoàn tác.',
    deleteAllConfirmBody: 'Bạn có chắc chắn muốn xóa tất cả hội thoại? Thao tác này không thể hoàn tác.',
    deleteSuccess: 'Đã xóa thành công',
    deleteFailed: 'Xóa thất bại, vui lòng thử lại sau'
  },
  listSpaceSidebar: {
    all: 'Tất cả',
    workspace: 'Workspace',
    spaces: 'Được chia sẻ với tôi',
    favorites: 'Đã gắn sao',
    recents: 'Gần đây'
  },
  resourceOrigin: {
    mine: 'Của tôi',
    mineTooltip: 'Do bạn tạo',
    tenant: 'Workspace',
    tenantTooltip: 'Do thành viên khác trong Workspace này tạo',
    tenantTooltipWithCreator: 'Do {creator} tạo',
    space: 'Space',
    spaceTooltip: 'Được chia sẻ qua space "{space}"',
    spaceTooltipWithTenant: 'Được chia sẻ qua space "{space}" · từ {tenant}',
    shared: 'Bên ngoài',
    sharedTooltip: 'Truy cập từ Workspace bên ngoài thông qua Shared Space'
  },
  common: {
    add: 'Thêm',
    me: 'Tôi',
    confirm: 'Xác nhận',
    cancel: 'Hủy',
    unsavedChanges: {
      title: 'Thay đổi chưa lưu',
      body: 'Các thay đổi của bạn sẽ bị mất nếu đóng bây giờ. Vẫn đóng?',
      discard: 'Bỏ thay đổi',
      keepEditing: 'Tiếp tục chỉnh sửa'
    },
    fullscreen: 'Toàn màn hình',
    exitFullscreen: 'Thoát toàn màn hình',
    save: 'Lưu',
    delete: 'Xóa',
    edit: 'Sửa',
    copy: 'Sao chép',
    copied: 'Đã sao chép',
    copySuccess: 'Sao chép thành công',
    default: 'Mặc định',
    create: 'Tạo',
    download: 'Tải xuống',
    refresh: 'Làm mới',
    loading: 'Đang tải...',
    noData: 'Không có dữ liệu',
    noMoreData: 'Đã tải hết nội dung',
    loadMore: 'Tải thêm',
    error: 'Lỗi',
    success: 'Thành công',
    failed: 'Thất bại',
    info: 'Thông tin',
    selectAll: 'Chọn tất cả',
    yes: 'Có',
    no: 'Không',
    close: 'Đóng',
    back: 'Quay lại',
    next: 'Tiếp theo',
    finish: 'Hoàn tất',
    all: 'Tất cả',
    clear: 'Xóa',
    website: 'Trang web chính thức',
    clawhubSkill: 'Claw Skill',
    github: 'GitHub',
    githubStarTip: 'Mở repo trên GitHub — hãy tặng sao nếu bạn thấy hữu ích',
    on: 'Bật',
    off: 'Tắt',
    confirmDelete: 'Xác nhận xóa',
    createSuccess: 'Tạo thành công',
    deleteSuccess: 'Xóa thành công',
    deleteFailed: 'Xóa thất bại',
    updateSuccess: 'Cập nhật thành công',
    saveSuccess: 'Đã lưu thành công',
    saveFailed: 'Lưu thất bại',
    operationFailed: 'Thao tác thất bại',
    file: 'Tệp',
    skill: 'Skill',
    knowledgeBase: 'Knowledge Base',
    noResult: 'Không có kết quả',
    remove: 'Gỡ',
    avatar: 'Ảnh đại diện',
    defaultUser: 'Người dùng',
    copyFailed: 'Sao chép thất bại',
    retry: 'Thử lại',
    expand: 'Mở rộng',
    collapse: 'Thu gọn'
  },
  file: {
    upload: 'Tải tệp lên'
  },
  error: {
    networkError: 'Lỗi mạng, vui lòng kiểm tra kết nối',
    requestTimeout: 'Yêu cầu đã hết thời gian chờ. Với tệp lớn hoặc kết nối chậm, bạn có thể cần thử lại.',
    invalidCredentials: 'Tên người dùng hoặc mật khẩu không đúng',
    tokenRefreshFailed: 'Làm mới Token thất bại',
    pleaseRelogin: 'Vui lòng đăng nhập lại',
    fileSizeExceeded: 'Kích thước tệp không được vượt quá {size}MB!',
    unsupportedFileType: 'Loại tệp không được hỗ trợ!',
    invalidFileType: 'Loại tệp không hợp lệ!',
    invalidImageLink: 'Liên kết hình ảnh không hợp lệ',
    missingKbId: 'Thiếu ID knowledge base',
    tokenNotFound: 'Không tìm thấy Token đăng nhập, vui lòng đăng nhập lại',
    streamFailed: 'Kết nối Streaming thất bại',
    auth: {
      loginFailed: 'Đăng nhập thất bại',
      registerFailed: 'Đăng ký thất bại',
      getUserFailed: 'Không thể lấy thông tin người dùng',
      getTenantFailed: 'Không thể lấy thông tin Workspace',
      updatePreferencesFailed: 'Không thể cập nhật tùy chọn cá nhân',
      refreshTokenFailed: 'Làm mới Token thất bại',
      logoutFailed: 'Đăng xuất thất bại',
      validateTokenFailed: 'Xác thực Token thất bại'
    },
    model: {
      createFailed: 'Không thể tạo Model',
      getFailed: 'Không thể lấy thông tin Model',
      updateFailed: 'Không thể cập nhật Model',
      deleteFailed: 'Không thể xóa Model'
    },
    tenant: {
      listFailed: 'Không thể tải danh sách Workspace',
      searchFailed: 'Không thể tìm kiếm Workspace',
      getApiPrincipalConfigFailed: 'Không thể lấy cấu hình API principal',
      updateApiPrincipalConfigFailed: 'Không thể cập nhật cấu hình API principal',
      createApiPrincipalTestTokenFailed: 'Không thể tạo Token kiểm tra API',
      updateFailed: 'Không thể cập nhật thông tin Workspace',
      deleteFailed: 'Không thể xóa Workspace'
    },
    initialization: {
      checkFailed: 'Kiểm tra thất bại',
      testFailed: 'Kiểm thử thất bại'
    }
  },
  language: {
    zhCN: '简体中文',
    zhTW: '繁體中文',
    enUS: 'English',
    ruRU: 'Русский',
    koKR: '한국어',
    jaJP: '日本語',
    selectLanguage: 'Chọn ngôn ngữ',
    language: 'Ngôn ngữ',
    languageDescription: 'Chọn ngôn ngữ hiển thị của giao diện',
    languageSaved: 'Đã lưu cài đặt ngôn ngữ',
    viVN: 'Tiếng Việt'
  },
  general: {
    title: 'Cài đặt chung',
    allSettings: 'Tất cả cài đặt',
    personalSettings: 'Cài đặt cá nhân',
    helpAndDocs: 'Trợ giúp & Tài liệu',
    description: 'Cấu hình ngôn ngữ, giao diện và các tùy chọn cơ bản khác',
    settings: 'Cài đặt',
    close: 'Đóng Cài đặt'
  },
  theme: {
    theme: 'Giao diện',
    themeDescription: 'Chọn chủ đề hiển thị cho giao diện, hỗ trợ tự động chuyển theo cài đặt hệ thống',
    light: 'Sáng',
    dark: 'Tối',
    system: 'Theo hệ thống',
    selectTheme: 'Chọn giao diện'
  },
  font: {
    uiFont: 'Phông chữ giao diện',
    uiFontDescription: 'Phông chữ dùng cho menu, nội dung, nút bấm và hầu hết văn bản giao diện',
    monoFont: 'Phông chữ mã nguồn',
    monoFontDescription: 'Dùng cho khối mã, lệnh terminal, API Key, đường dẫn tệp và các văn bản kỹ thuật khác. Mọi ký tự có cùng độ rộng nên bạn dễ phân biệt 0 với O và 1 với l.',
    selectFont: 'Chọn phông chữ',
    sansPreview: 'Chữ Việt có dấu — Ăă Ơơ Ưư Đđ Aa Gg Oo 0123',
    monoPreview: 'const msg = \'Hello\'; // 0O1l',
    sans: {
      system: 'Mặc định hệ thống',
      pingfang: 'PingFang SC',
      georgia: 'Georgia (Serif)',
      yahei: 'Microsoft YaHei',
      times: 'Times New Roman (Serif)',
      'noto-cjk': 'Noto Sans CJK',
      'dejavu-serif': 'DejaVu Serif (Serif)',
      'sans-serif': 'Sans-Serif chung'
    },
    mono: {
      system: 'Mặc định hệ thống',
      menlo: 'Menlo',
      monaco: 'Monaco',
      consolas: 'Consolas',
      cascadia: 'Cascadia Code',
      'dejavu-mono': 'DejaVu Sans Mono',
      'liberation-mono': 'Liberation Mono',
      monospace: 'Monospace chung'
    },
    fontSize: 'Cỡ chữ',
    fontSizeDescription: 'Thay đổi tỷ lệ toàn bộ giao diện (chữ, biểu tượng, khoảng cách) và áp dụng ngay lập tức',
    size: {
      small: 'Nhỏ',
      normal: 'Bình thường',
      large: 'Lớn'
    }
  },
  platform: {
    subtitle: 'Nền tảng tri thức doanh nghiệp dựa trên LLM',
    description: 'Truy xuất RAG, suy luận kiểu Agent và Wiki knowledge base — giúp tài liệu của bạn thực sự được hiểu và khai thác hiệu quả',
    rag: 'Sinh câu trả lời tăng cường bằng RAG',
    agent: 'ReAct Agent',
    wiki: 'Wiki Knowledge Base',
    hybridSearch: 'Hybrid search',
    multimodalParsing: 'Phân tích tài liệu đa phương thức',
    hybridSearchEngine: 'Hybrid search + Knowledge Graph',
    ragQandA: 'Hỏi đáp với ReAct Agent',
    independentTenant: 'Workspace độc lập',
    fullApiAccess: 'Truy cập API đầy đủ',
    knowledgeBaseManagement: 'Quản lý Knowledge Base',
    carousel: {
      agenticRagTitle: 'Agentic RAG',
      agenticRagDesc: 'Suy luận ReAct + gọi công cụ + suy nghĩ nhiều bước',
      hybridSearchTitle: 'Chiến lược Hybrid search',
      hybridSearchDesc: 'BM25 + Vector + Knowledge Graph',
      wikiTitle: 'Wiki Knowledge Base',
      wikiDesc: 'Chắt lọc tài liệu thành tri thức có cấu trúc, liên kết với nhau',
      smartDocRetrievalTitle: 'Truy xuất tài liệu thông minh',
      smartDocRetrievalDesc: 'Phân tích đa định dạng PDF/Word/Hình ảnh'
    }
  },
  time: {
    today: 'Hôm nay',
    yesterday: 'Hôm qua',
    last7Days: '7 ngày qua',
    last30Days: '30 ngày qua',
    lastYear: 'Năm qua',
    earlier: 'Trước đó',
    pinned: 'Đã ghim'
  },
  promptTemplate: {
    noTemplates: 'Không có mẫu nào',
    selectTemplate: 'Chọn mẫu',
    useTemplate: 'Dùng mẫu',
    resetDefault: 'Khôi phục mặc định',
    default: 'Mặc định',
    withKnowledgeBase: 'KB',
    withWebSearch: 'Tìm kiếm web'
  },
  preview: {
    tab: 'Xem trước',
    loading: 'Đang tải bản xem trước tài liệu...',
    loadFailed: 'Không thể tải bản xem trước tài liệu',
    retry: 'Thử lại',
    unsupported: 'Loại tệp này không hỗ trợ xem trước trực tuyến',
    unsupportedHint: 'Vui lòng tải xuống và mở bằng ứng dụng trên máy',
    zoomIn: 'Phóng to',
    zoomOut: 'Thu nhỏ',
    fullscreen: 'Toàn màn hình',
    exitFullscreen: 'Thoát toàn màn hình',
    htmlRendered: 'Xem trước đã hiển thị',
    htmlSource: 'Xem mã nguồn',
    audioLoading: 'Đang tải âm thanh…',
    audioNotSupported: 'Trình duyệt của bạn không hỗ trợ phát âm thanh',
    videoNotSupported: 'Trình duyệt của bạn không hỗ trợ phát video'
  },
  commandPalette: {
    placeholder: 'Tìm kiếm knowledge base, tệp, hội thoại…',
    clearRecent: 'Xóa',
    retrieval: 'Cài đặt truy xuất',
    untitledSession: 'Hội thoại chưa đặt tên',
    errors: {
      knowledge: 'Không tìm được trong Knowledge Base. Vui lòng thử lại.',
      messages: 'Không tìm được trong nội dung hội thoại. Vui lòng thử lại.'
    },
    scope: {
      placeholder: 'Tìm kiếm trong knowledge base này…',
      remove: 'Bỏ phạm vi (Backspace)'
    },
    group: {
      chunks: 'Tệp',
      messages: 'Tin nhắn',
      kbs: 'Knowledge base',
      agents: 'Agent',
      sessionsByTitle: 'Hội thoại (theo tiêu đề)',
      commands: 'Lệnh',
      recent: 'Gần đây',
      quickActions: 'Thao tác nhanh'
    },
    match: {
      vector: 'Vector',
      keyword: 'Từ khóa'
    },
    quick: {
      newChat: 'Hội thoại mới',
      knowledgeBases: 'Mở knowledge base',
      agents: 'Mở agent',
      organizations: 'Mở shared space',
      settings: 'Mở cài đặt',
      productTour: 'Giới thiệu sản phẩm',
      assistant: 'Mở {name}'
    },
    empty: {
      noResults: 'Không tìm thấy kết quả phù hợp',
      askAi: 'Hỏi AI trực tiếp',
      adjustRetrieval: 'Điều chỉnh truy xuất'
    },
    hotkey: {
      select: 'Di chuyển',
      enter: 'Mở',
      cmdNumber: 'Chuyển đến',
      cmdEnter: 'Bắt đầu trò chuyện',
      esc: 'Đóng'
    }
  },
  tools: {
    multiKbSearch: 'Tìm kiếm đa KB',
    searchKnowledge: 'Tìm kiếm tri thức',
    readDocument: 'Đọc tài liệu',
    listDocuments: 'Liệt kê tài liệu',
    knowledgeSearch: 'Tìm kiếm tri thức',
    grepChunks: 'Tìm kiếm theo mẫu văn bản',
    getChunkDetail: 'Lấy chi tiết Chunk',
    listKnowledgeChunks: 'Liệt kê Chunk tri thức',
    listKnowledgeBases: 'Liệt kê Knowledge Base',
    getDocumentInfo: 'Lấy thông tin tài liệu',
    queryKnowledgeGraph: 'Truy vấn Knowledge Graph',
    think: 'Suy luận sâu',
    todoWrite: 'Lập kế hoạch',
    askUser: 'Hỏi người dùng'
  },
  mermaid: {
    diagram: 'Sơ đồ',
    expand: 'Mở rộng',
    zoomIn: 'Phóng to',
    zoomOut: 'Thu nhỏ',
    reset: 'Đặt lại',
    download: 'Tải xuống hình ảnh',
    close: 'Đóng',
    downloading: 'Đang tải xuống...'
  }
}
